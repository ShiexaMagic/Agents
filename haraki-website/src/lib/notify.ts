import "server-only";
import { getPayloadClient, getSiteSettings } from "./cms";

/**
 * Emails the theatre about a new order, enrollment request or contact message.
 * Sending is only active when an email adapter is configured (RESEND_API_KEY, see payload.config.ts);
 * otherwise nothing is sent — the submission is still saved in the admin "Inbox".
 * Recipient: Site settings → "Notification email" (falls back to the public email).
 */
export async function sendNotification(subject: string, fields: Record<string, string | number | undefined>, replyTo?: string) {
  if (!process.env.RESEND_API_KEY) return;
  try {
    const [payload, settings] = await Promise.all([getPayloadClient(), getSiteSettings()]);
    const to = settings.notificationEmail;
    if (!to) return;
    const rows = Object.entries(fields)
      .filter(([, v]) => v !== undefined && v !== "")
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    await payload.sendEmail({ to, subject, text: `${rows}\n\n— ${new Date().toISOString()}\nOpen the admin: /admin`, replyTo });
  } catch (err) {
    // Never fail a customer's submission because the notification email could not be sent.
    console.error("[notify] email failed", err);
  }
}
