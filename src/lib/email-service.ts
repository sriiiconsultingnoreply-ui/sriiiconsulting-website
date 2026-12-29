import nodemailer from "nodemailer";
import { randomUUID } from "node:crypto";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export type EmailTemplate = {
  id?: string;
  subject?: string;
  text: string;
  html: string;
};

let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function brandedTemplate(input: {
  firstName?: string;
  heading: string;
  body: string;
  ctaLabel?: string;
  ctaUrl?: string;
}) {
  const firstName = input.firstName?.trim();
  const greeting = firstName ? `Hi ${escapeHtml(firstName)},` : "Hello,";
  const text = `${greeting}\n\n${input.body}${input.ctaUrl ? `\n\n${input.ctaLabel || "Continue"}: ${input.ctaUrl}` : ""}\n\nBest,\nSriiiConsulting\nWork smarter, not harder.`;
  const cta = input.ctaUrl
    ? `<p style="margin:24px 0"><a href="${escapeHtml(input.ctaUrl)}" style="display:inline-block;padding:13px 18px;border-radius:10px;background:#4c7fe8;color:#fff;text-decoration:none;font-weight:700">${escapeHtml(input.ctaLabel || "Continue")}</a></p>`
    : "";
  const html = `<!doctype html><html><body style="margin:0;background:#f3f5f8;font-family:Arial,sans-serif;color:#17191f"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:32px 16px"><table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#fff;border-radius:16px;overflow:hidden"><tr><td style="padding:24px 32px;background:#17233c;color:#fff;font-weight:800"><img src="${escapeHtml(process.env.NEXT_PUBLIC_SITE_URL || "https://sriiiconsulting.org")}/assets/images/logo.png" alt="SriiiConsulting" height="38" style="height:38px;vertical-align:middle" /> SriiiConsulting</td></tr><tr><td style="padding:32px"><h1 style="margin:0 0 16px;font-size:26px">${escapeHtml(input.heading)}</h1><p style="line-height:1.7">${greeting}</p><p style="line-height:1.7">${escapeHtml(input.body).replace(/\n/g, "<br>")}</p>${cta}<p style="line-height:1.7">Best,<br><strong>SriiiConsulting</strong><br><span style="color:#656b76">Work smarter, not harder.</span></p></td></tr></table></td></tr></table></body></html>`;
  return { text, html };
}

function getTransporter() {
  if (transporter) return transporter;
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
  return transporter;
}

export async function sendTransactionalEmail(input: {
  to: string;
  subject: string;
  template: EmailTemplate;
  idempotencyKey: string;
  type: string;
  contactEmail?: string;
}) {
  const supabase = getSupabaseAdmin();
  let deliveryId: string = randomUUID();
  let attemptsBefore = 0;

  if (supabase) {
    const { data: existing, error } = await supabase
      .from("automation_email_deliveries")
      .select("id,status,attempts,provider_message_id")
      .eq("idempotency_key", input.idempotencyKey)
      .maybeSingle();
    if (error) throw new Error(`Could not check email delivery status: ${error.message}`);

    if (existing?.status === "sent") {
      return {
        sent: true,
        duplicate: true,
        providerMessageId: String(existing.provider_message_id || ""),
      };
    }
    if (existing?.status === "pending") {
      return { sent: false, duplicate: true, pending: true };
    }
    if (existing) {
      deliveryId = String(existing.id);
      attemptsBefore = Number(existing.attempts) || 0;
      const { data: claimed, error: claimError } = await supabase
        .from("automation_email_deliveries")
        .update({ status: "pending", failure_reason: "", updated_at: new Date().toISOString() })
        .eq("id", deliveryId)
        .eq("status", existing.status)
        .select("id")
        .maybeSingle();
      if (claimError) throw new Error(`Could not retry email delivery: ${claimError.message}`);
      if (!claimed) return { sent: false, duplicate: true, pending: true };
    } else {
      const { error: insertError } = await supabase.from("automation_email_deliveries").insert({
        id: deliveryId,
        idempotency_key: input.idempotencyKey,
        email_type: input.type,
        recipient: input.to,
        subject: input.subject,
        status: "pending",
        attempts: 0,
      });
      if (insertError?.code === "23505") return { sent: false, duplicate: true, pending: true };
      if (insertError) throw new Error(`Could not record email delivery: ${insertError.message}`);
    }
  }

  async function updateDelivery(values: Record<string, unknown>) {
    if (!supabase) return;
    const { error } = await supabase.from("automation_email_deliveries").update({
      ...values,
      updated_at: new Date().toISOString(),
    }).eq("id", deliveryId);
    if (error) throw new Error(`Could not update email delivery status: ${error.message}`);
  }

  const smtp = getTransporter();
  if (!smtp) {
    await updateDelivery({
      status: "failed",
      failure_reason: "smtp_not_configured",
      attempts: attemptsBefore + 1,
    });
    return { sent: false, duplicate: false, reason: "smtp_not_configured" };
  }

  for (let attempt = 1; attempt <= 3; attempt++) {
    let info: { messageId?: string };
    try {
      info = await new Promise((resolve, reject) => {
        smtp.sendMail({
          from: `"SriiiConsulting" <noreply@sriiiconsulting.org>`,
          to: input.to,
          replyTo: process.env.CRM_MAIL_REPLY_TO || process.env.MAIL_FROM || process.env.SMTP_USER,
          subject: input.subject,
          text: input.template.text,
          html: input.template.html,
        }, (error, result) => {
          if (error) reject(error);
          else resolve(result);
        });
      });
    } catch (error) {
      const reason = error instanceof Error ? error.message.slice(0, 500) : "smtp_send_failed";
      if (attempt === 3) {
        await updateDelivery({
          status: "failed",
          attempts: attemptsBefore + attempt,
          failure_reason: reason,
        });
      }
      if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, 200 * attempt));
      continue;
    }
    await updateDelivery({
      status: "sent",
      attempts: attemptsBefore + attempt,
      provider_message_id: String(info.messageId || ""),
    });
    if (supabase && input.contactEmail) {
      await supabase.from("crm_outreach").insert({
        email: input.contactEmail.trim().toLowerCase(),
        template_id: input.type,
        subject: input.subject,
      }).then(({ error }) => {
        if (error) console.warn("Could not record CRM outreach:", error.message);
      });
    }
    return { sent: true, duplicate: false, providerMessageId: info.messageId };
  }
  return { sent: false, duplicate: false, reason: "smtp_send_failed" };
}
