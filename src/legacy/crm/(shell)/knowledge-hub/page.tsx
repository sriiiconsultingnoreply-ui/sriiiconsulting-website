"use client";

import { useCallback, useEffect, useState } from "react";

import styles from "../cms-tools.module.css";

type ResourceRow = {
  id: string;
  title: string;
  type?: string;
  author?: string;
  description?: string;
  cta_label?: string;
  href: string;
  image_url?: string;
  filter?: string;
  is_external?: boolean;
  published?: boolean;
  sort_order?: number;
};

const FILTER_OPTIONS = [
  { value: "resource", label: "General" },
  { value: "guide", label: "Guide" },
  { value: "toolkit", label: "Toolkit" },
  { value: "template", label: "Template" },
  { value: "checklist", label: "Checklist" },
  { value: "grant", label: "Grant" },
  { value: "success-story", label: "Success story" },
];

const fetchOpts: RequestInit = { credentials: "include" };

async function uploadFile(file: File, folder: string): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("folder", folder);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd, credentials: "include" });
  const data = (await res.json()) as { ok?: boolean; url?: string; message?: string };
  if (!res.ok || !data.ok || !data.url) {
    throw new Error(data.message || "Upload failed.");
  }
  return data.url;
}

export default function CrmKnowledgeHubPage() {
  const [items, setItems] = useState<ResourceRow[]>([]);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  const [title, setTitle] = useState("");
  const [type, setType] = useState("resource");
  const [author, setAuthor] = useState("SriiiConsulting");
  const [description, setDescription] = useState("");
  const [ctaLabel, setCtaLabel] = useState("Learn more");
  const [href, setHref] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [filter, setFilter] = useState("resource");
  const [isExternal, setIsExternal] = useState(false);
  const [published, setPublished] = useState(true);
  const [sortOrder, setSortOrder] = useState(0);

  const [editingId, setEditingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setMessage("");
    const res = await fetch("/api/admin/resources", fetchOpts);
    if (res.status === 401) {
      window.location.assign("/crm/login");
      return;
    }
    const data = (await res.json()) as { ok?: boolean; items?: ResourceRow[]; message?: string };
    if (!data.ok) {
      setMessage(data.message || "Failed to load resources.");
      return;
    }
    setItems(data.items || []);
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => {
      void load();
    }, 0);
    return () => window.clearTimeout(t);
  }, [load]);

  function resetNewForm() {
    setTitle("");
    setType("resource");
    setAuthor("SriiiConsulting");
    setDescription("");
    setCtaLabel("Learn more");
    setHref("");
    setImageUrl("");
    setFilter("resource");
    setIsExternal(false);
    setPublished(true);
    setSortOrder(0);
  }

  function startEdit(row: ResourceRow) {
    setEditingId(row.id);
    setTitle(row.title || "");
    setType(row.type || "resource");
    setAuthor(row.author || "SriiiConsulting");
    setDescription(row.description || "");
    setCtaLabel(row.cta_label || "Learn more");
    setHref(row.href || "");
    setImageUrl(row.image_url || "");
    setFilter(row.filter || "resource");
    setIsExternal(Boolean(row.is_external));
    setPublished(row.published !== false);
    setSortOrder(typeof row.sort_order === "number" ? row.sort_order : 0);
    setMessage("");
  }

  function cancelEdit() {
    setEditingId(null);
    resetNewForm();
  }

  function buildPayload(): Record<string, unknown> {
    return {
      title: title.trim() || "Untitled resource",
      type: type.trim() || "resource",
      author: author.trim() || "SriiiConsulting",
      description: description.trim(),
      cta_label: ctaLabel.trim() || "Learn more",
      href: href.trim() || "#",
      image_url: imageUrl.trim(),
      filter: filter.trim() || "resource",
      is_external: isExternal,
      published,
      sort_order: Number.isFinite(sortOrder) ? sortOrder : 0,
    };
  }

  async function createResource() {
    if (!title.trim()) {
      setMessage("Add a title.");
      return;
    }
    if (!href.trim()) {
      setMessage("Add a link (page URL, PDF, or download).");
      return;
    }
    const res = await fetch("/api/admin/resources", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(buildPayload()),
    });
    if (res.status === 401) {
      window.location.assign("/crm/login");
      return;
    }
    const data = (await res.json()) as { ok?: boolean; message?: string };
    if (!data.ok) {
      setMessage(data.message || "Create failed.");
      return;
    }
    resetNewForm();
    await load();
  }

  async function saveEdit() {
    if (!editingId) return;
    const res = await fetch(`/api/admin/resources/${editingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(buildPayload()),
    });
    if (res.status === 401) {
      window.location.assign("/crm/login");
      return;
    }
    const data = (await res.json()) as { ok?: boolean; message?: string };
    if (!data.ok) {
      setMessage(data.message || "Save failed.");
      return;
    }
    cancelEdit();
    await load();
  }

  async function removeResource(id: string) {
    if (!window.confirm("Delete this resource?")) return;
    const res = await fetch(`/api/admin/resources/${id}`, { method: "DELETE", credentials: "include" });
    if (res.status === 401) {
      window.location.assign("/crm/login");
      return;
    }
    if (editingId === id) cancelEdit();
    await load();
  }

  async function onPickImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage("");
    try {
      const url = await uploadFile(file, "resources");
      setImageUrl(url);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function onPickPdf(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage("");
    try {
      const url = await uploadFile(file, "resources");
      setHref(url);
      if (!title.trim()) {
        setTitle(file.name.replace(/\.[^.]+$/, ""));
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Knowledge Hub resources</h1>
      <p className={styles.lead}>
        Add guides, toolkits, and downloads that appear in the Knowledge Hub grid. Upload a cover image and optional
        PDF; the main button can point to an internal page or open an external link.
      </p>

      <div className={styles.cardPanel}>
        <p className={styles.sectionTitle}>{editingId ? "Edit resource" : "New resource"}</p>
        <div className={styles.formStack}>
          <div>
            <label className={styles.label} htmlFor="kr-title">
              Title *
            </label>
            <input
              id="kr-title"
              className={styles.input}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Grant readiness checklist"
            />
          </div>
          <div className={styles.row2}>
            <div>
              <label className={styles.label} htmlFor="kr-filter">
                Category (filter)
              </label>
              <select
                id="kr-filter"
                className={styles.input}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                {FILTER_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={styles.label} htmlFor="kr-sort">
                Sort order
              </label>
              <input
                id="kr-sort"
                type="number"
                className={styles.input}
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
              />
            </div>
          </div>
          <div>
            <label className={styles.label} htmlFor="kr-author">
              Author / byline
            </label>
            <input
              id="kr-author"
              className={styles.input}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>
          <div>
            <label className={styles.label} htmlFor="kr-desc">
              Short description
            </label>
            <textarea
              id="kr-desc"
              className={styles.textarea}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="2–4 sentences: what they get and who it is for."
              rows={4}
            />
          </div>
          <div>
            <label className={styles.label} htmlFor="kr-href">
              Primary link *
            </label>
            <input
              id="kr-href"
              className={styles.input}
              value={href}
              onChange={(e) => setHref(e.target.value)}
              placeholder="/resources or https://…"
            />
            <div className={styles.uploadRow}>
              <label className={styles.btnGhost}>
                {uploading ? "Uploading…" : "Upload PDF (sets link)"}
                <input type="file" accept="application/pdf" hidden onChange={(e) => void onPickPdf(e)} />
              </label>
            </div>
          </div>
          <div>
            <label className={styles.label} htmlFor="kr-cta">
              Button label
            </label>
            <input
              id="kr-cta"
              className={styles.input}
              value={ctaLabel}
              onChange={(e) => setCtaLabel(e.target.value)}
              placeholder="Download / Read more"
            />
          </div>
          <div>
            <label className={styles.label} htmlFor="kr-img">
              Image URL (card art)
            </label>
            <input
              id="kr-img"
              className={styles.input}
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://… or upload"
            />
            <div className={styles.uploadRow}>
              <label className={styles.btnGhost}>
                {uploading ? "Uploading…" : "Upload image"}
                <input type="file" accept="image/*" hidden onChange={(e) => void onPickImage(e)} />
              </label>
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="Preview"
                  width={72}
                  height={72}
                  style={{ objectFit: "cover", borderRadius: 8 }}
                />
              ) : null}
            </div>
          </div>
          <label className={styles.checkRow}>
            <input type="checkbox" checked={isExternal} onChange={(e) => setIsExternal(e.target.checked)} />
            Open link in new tab (external)
          </label>
          <label className={styles.checkRow}>
            <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
            Published on site
          </label>
          {editingId ? (
            <div className={styles.uploadRow}>
              <button type="button" className={styles.btnPrimary} onClick={() => void saveEdit()}>
                Save changes
              </button>
              <button type="button" className={styles.btnGhost} onClick={() => cancelEdit()}>
                Cancel
              </button>
            </div>
          ) : (
            <button type="button" className={styles.btnPrimary} onClick={() => void createResource()}>
              Add resource
            </button>
          )}
        </div>
      </div>

      {message ? <p className={styles.err}>{message}</p> : null}

      <p className={styles.sectionTitle}>Existing resources</p>
      <div className={styles.list}>
        {items.map((item) => (
          <div key={item.id} className={styles.row}>
            <div>
              <div className={styles.rowTitle}>{item.title}</div>
              <div className={styles.rowMeta}>
                {item.filter || "resource"} · {item.href}
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <button type="button" className={styles.btnGhost} onClick={() => startEdit(item)}>
                Edit
              </button>
              <button type="button" className={styles.btnDanger} onClick={() => void removeResource(item.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
