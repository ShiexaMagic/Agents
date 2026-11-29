/**
 * Form validation shared by the browser (instant feedback) and the server (authoritative check).
 * Returns error CODES; the UI translates them via the dictionary (form.errors.*).
 */
export type ErrorCode = "required" | "email" | "phone" | "age" | "tooLong" | "course" | "parentRequired";
export type FieldErrors<K extends string> = Partial<Record<K, ErrorCode>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts Georgian and international numbers: digits, spaces, dashes, parentheses, optional leading +
const PHONE = /^\+?[0-9\s\-()]{9,20}$/;

const str = (v: FormDataEntryValue | null | undefined) => (typeof v === "string" ? v.trim() : "");

export const enrollmentFields = ["studentName", "age", "parentName", "phone", "email", "course", "message"] as const;
export type EnrollmentField = (typeof enrollmentFields)[number];
export type EnrollmentData = Record<EnrollmentField, string>;

export function validateEnrollment(form: FormData, validCourses: string[]) {
  const data = Object.fromEntries(enrollmentFields.map((k) => [k, str(form.get(k))])) as EnrollmentData;
  const errors: FieldErrors<EnrollmentField> = {};

  if (!data.studentName) errors.studentName = "required";
  else if (data.studentName.length > 120) errors.studentName = "tooLong";

  const age = Number(data.age);
  if (!data.age) errors.age = "required";
  else if (!Number.isInteger(age) || age < 4 || age > 99) errors.age = "age";

  if (data.parentName.length > 120) errors.parentName = "tooLong";
  else if (!errors.age && age < 18 && !data.parentName) errors.parentName = "parentRequired";

  if (!data.phone) errors.phone = "required";
  else if (!PHONE.test(data.phone) || data.phone.replace(/\D/g, "").length < 9) errors.phone = "phone";

  if (!data.email) errors.email = "required";
  else if (!EMAIL.test(data.email) || data.email.length > 200) errors.email = "email";

  if (!data.course) errors.course = "required";
  else if (!validCourses.includes(data.course)) errors.course = "course";

  if (data.message.length > 2000) errors.message = "tooLong";

  return { data, errors, ok: Object.keys(errors).length === 0 };
}

export const contactFields = ["name", "email", "phone", "subject", "message"] as const;
export type ContactField = (typeof contactFields)[number];
export type ContactData = Record<ContactField, string>;

export function validateContact(form: FormData) {
  const data = Object.fromEntries(contactFields.map((k) => [k, str(form.get(k))])) as ContactData;
  const errors: FieldErrors<ContactField> = {};

  if (!data.name) errors.name = "required";
  else if (data.name.length > 120) errors.name = "tooLong";

  if (!data.email) errors.email = "required";
  else if (!EMAIL.test(data.email) || data.email.length > 200) errors.email = "email";

  if (data.phone && (!PHONE.test(data.phone) || data.phone.replace(/\D/g, "").length < 9)) errors.phone = "phone";

  if (data.subject.length > 200) errors.subject = "tooLong";

  if (!data.message) errors.message = "required";
  else if (data.message.length > 4000) errors.message = "tooLong";

  return { data, errors, ok: Object.keys(errors).length === 0 };
}
