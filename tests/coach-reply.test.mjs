import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
const typescript = require("typescript");
function loadTypeScriptModule(sourcePath, resolve = () => {
  throw new Error("Unexpected module import");
}) {
  const source = readFileSync(new URL(sourcePath, import.meta.url), "utf8");
  const compiled = typescript.transpileModule(source, {
    compilerOptions: { module: typescript.ModuleKind.CommonJS },
  }).outputText;
  const loadedModule = { exports: {} };
  new Function("require", "module", "exports", compiled)(resolve, loadedModule, loadedModule.exports);
  return loadedModule.exports;
}

const coachReply = loadTypeScriptModule("../src/lib/coach-reply.ts");
const route = loadTypeScriptModule("../src/app/api/sbap-ai-help/route.ts", (specifier) => {
  if (specifier === "next/server") {
    return {
      NextResponse: {
        json: (body, init) => new Response(JSON.stringify(body), {
          status: init?.status || 200,
          headers: { "content-type": "application/json" },
        }),
      },
    };
  }
  if (specifier === "@/lib/coach-reply") return coachReply;
  if (specifier === "@/lib/rate-limit") return { checkPublicRateLimit: () => ({ allowed: true }) };
  throw new Error(`Unexpected module import: ${specifier}`);
});

test("empty AI completions have useful section-specific guidance", () => {
  assert.match(coachReply.coachFallbackForField("goals"), /measurable outcomes/i);
  assert.match(coachReply.coachFallbackForField("smarterGoal"), /specific and measurable/i);
  assert.notEqual(coachReply.coachFallbackForField("unknown"), "");
});

test("retries an unavailable configured model with the production fallback", async (t) => {
  const previousKey = process.env.GROQ_API_KEY;
  const previousModel = process.env.GROQ_MODEL;
  const originalFetch = globalThis.fetch;
  process.env.GROQ_API_KEY = "test-key";
  process.env.GROQ_MODEL = "llama-3.1-8b-instant";
  const requestedModels = [];
  globalThis.fetch = async (_url, options) => {
    const requestBody = JSON.parse(options.body);
    requestedModels.push(requestBody.model);
    if (requestedModels.length === 1) {
      return new Response(JSON.stringify({ error: { code: "model_not_found" } }), { status: 404 });
    }
    return new Response(JSON.stringify({
      choices: [{ message: { content: "Set a measurable client target and a deadline." } }],
    }), { status: 200 });
  };
  t.after(() => {
    globalThis.fetch = originalFetch;
    if (previousKey === undefined) delete process.env.GROQ_API_KEY;
    else process.env.GROQ_API_KEY = previousKey;
    if (previousModel === undefined) delete process.env.GROQ_MODEL;
    else process.env.GROQ_MODEL = previousModel;
  });

  const response = await route.POST(new Request("https://example.test/api/sbap-ai-help", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ field: "goals", context: "Get more clients" }),
  }));
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.deepEqual(requestedModels, ["llama-3.1-8b-instant", "openai/gpt-oss-20b"]);
  assert.match(result.data.suggestion, /measurable client target/i);
});
