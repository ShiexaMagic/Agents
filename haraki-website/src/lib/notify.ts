import "server-only";

/**
 * Delivers a form submission to the theatre.
 *
 * TODO(email): wire a real email provider. Currently submissions are only LOGGED on the server.
 * Recommended: Resend (https://resend.com) — free tier is enough for a theatre website.
 *   1. npm install resend
 *   2. Set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL (see .env.example)
 *   3. Replace the body of this function with:
 *
 *      import { Resend } from "resend";
 *      const resend = new Resend(process.env.RESEND_API_KEY);
 *      const { error } = await resend.emails.send({
 *        from: process.env.CONTACT_FROM_EMAIL!,
 *        to: process.env.CONTACT_TO_EMAIL!,
 *        replyTo: replyTo,
 *        subject,
 *        text: Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join("\n"),
 *      });
 *      if (error) throw new Error(error.message);
 */
export async function sendNotification(subject: string, fields: Record<string, string>, replyTo?: string) {
  console.log(`[form] ${subject}`, { replyTo, ...fields, receivedAt: new Date().toISOString() });
}
