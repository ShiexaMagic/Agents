"use server";

import { courses } from "@/content/courses";
import { sendNotification } from "@/lib/notify";
import { validateContact, validateEnrollment, type ErrorCode } from "@/lib/validation";

export type FormState = {
  status: "idle" | "success" | "error";
  errors?: Record<string, ErrorCode>;
  /** Echo of submitted values so fields stay filled after a server-side validation error. */
  values?: Record<string, string>;
};

/** Hidden "website" field: humans never fill it, simple bots do. */
function isSpam(form: FormData) {
  return typeof form.get("website") === "string" && (form.get("website") as string).length > 0;
}

export async function submitEnrollment(_prev: FormState, form: FormData): Promise<FormState> {
  if (isSpam(form)) return { status: "success" };
  const { data, errors, ok } = validateEnrollment(
    form,
    courses.map((c) => c.slug),
  );
  if (!ok) return { status: "error", errors: errors as Record<string, ErrorCode>, values: data };

  try {
    await sendNotification(`New school enrollment: ${data.course}`, data, data.email);
    return { status: "success" };
  } catch (err) {
    console.error("[form] enrollment failed", err);
    return { status: "error", values: data };
  }
}

export async function submitContact(_prev: FormState, form: FormData): Promise<FormState> {
  if (isSpam(form)) return { status: "success" };
  const { data, errors, ok } = validateContact(form);
  if (!ok) return { status: "error", errors: errors as Record<string, ErrorCode>, values: data };

  try {
    await sendNotification(`New contact message: ${data.subject || "(no subject)"}`, data, data.email);
    return { status: "success" };
  } catch (err) {
    console.error("[form] contact failed", err);
    return { status: "error", values: data };
  }
}
