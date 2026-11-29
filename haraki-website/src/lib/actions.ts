"use server";

import { getCourses, getPayloadClient } from "@/lib/cms";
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

/** Enrollment form → saved to "Enrollment requests" in the admin (+ optional email). */
export async function submitEnrollment(_prev: FormState, form: FormData): Promise<FormState> {
  if (isSpam(form)) return { status: "success" };
  const courses = (await getCourses()).filter((c) => c.enrollmentOpen);
  const { data, errors, ok } = validateEnrollment(
    form,
    courses.map((c) => c.slug),
  );
  if (!ok) return { status: "error", errors: errors as Record<string, ErrorCode>, values: data };

  try {
    const course = courses.find((c) => c.slug === data.course);
    const payload = await getPayloadClient();
    await payload.create({
      collection: "enrollment-requests",
      data: {
        studentName: data.studentName,
        age: Number(data.age),
        parentName: data.parentName || undefined,
        phone: data.phone,
        email: data.email,
        courseName: course?.name.ka ?? data.course,
        course: course?.id,
        message: data.message || undefined,
      },
    });
    await sendNotification(`ახალი განაცხადი სკოლაში: ${course?.name.ka ?? data.course}`, data, data.email);
    return { status: "success" };
  } catch (err) {
    console.error("[form] enrollment failed", err);
    return { status: "error", values: data };
  }
}

/** Contact form → saved to "Contact messages" in the admin (+ optional email). */
export async function submitContact(_prev: FormState, form: FormData): Promise<FormState> {
  if (isSpam(form)) return { status: "success" };
  const { data, errors, ok } = validateContact(form);
  if (!ok) return { status: "error", errors: errors as Record<string, ErrorCode>, values: data };

  try {
    const payload = await getPayloadClient();
    await payload.create({
      collection: "contact-messages",
      data: { name: data.name, email: data.email, phone: data.phone || undefined, subject: data.subject || undefined, message: data.message },
    });
    await sendNotification(`ახალი შეტყობინება საიტიდან: ${data.subject || data.name}`, data, data.email);
    return { status: "success" };
  } catch (err) {
    console.error("[form] contact failed", err);
    return { status: "error", values: data };
  }
}
