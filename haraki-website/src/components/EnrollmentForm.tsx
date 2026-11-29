"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { submitEnrollment } from "@/lib/actions";
import { enrollmentFields, validateEnrollment } from "@/lib/validation";
import { buttonClass } from "./Button";
import { Honeypot, SelectField, TextArea, TextField } from "./FormFields";
import { ErrorSummary, FormSuccess } from "./FormStatus";
import { useValidatedForm } from "./useValidatedForm";

type Props = { dict: Dictionary; courses: { slug: string; name: string; ageGroup: string }[] };

export function EnrollmentForm(props: Props) {
  // Changing the key remounts the form, giving a fresh, empty form after "send another".
  const [key, setKey] = useState(0);
  return <EnrollmentFormInner key={key} {...props} onReset={() => setKey((k) => k + 1)} />;
}

function EnrollmentFormInner({ dict, courses, onReset }: Props & { onReset: () => void }) {
  const slugs = courses.map((c) => c.slug);
  const f = dict.form;
  const { state, formAction, pending, errors, hasErrors, onSubmit, onChange } = useValidatedForm(
    submitEnrollment,
    (fd) => validateEnrollment(fd, slugs),
    enrollmentFields,
    "enroll",
  );
  const selectRef = useRef<HTMLSelectElement>(null);

  // Pre-select a course from ?course=<slug> (links from course cards / home page).
  useEffect(() => {
    const course = new URLSearchParams(window.location.search).get("course");
    if (course && selectRef.current && slugs.includes(course)) selectRef.current.value = course;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (state.status === "success") {
    return <FormSuccess title={f.successTitle} text={f.enrollSuccess} again={f.sendAnother} onAgain={onReset} />;
  }

  const err = (k: keyof typeof errors) => (errors[k] ? f.errors[errors[k]!] : undefined);
  const v = state.values ?? {};
  const common = { optionalLabel: f.optional, requiredLabel: f.required };

  return (
    <form action={formAction} onSubmit={onSubmit} onChange={onChange} noValidate className="relative grid gap-6 sm:grid-cols-2">
      <Honeypot />
      {(hasErrors || (state.status === "error" && !state.errors)) && (
        <div className="sm:col-span-2">
          <ErrorSummary message={hasErrors ? f.fixErrors : f.genericError} />
        </div>
      )}
      <TextField {...common} id="enroll-studentName" name="studentName" label={f.studentName} required autoComplete="name" defaultValue={v.studentName} error={err("studentName")} />
      <TextField {...common} id="enroll-age" name="age" label={f.age} required type="number" inputMode="numeric" min={4} max={99} defaultValue={v.age} error={err("age")} />
      <TextField {...common} id="enroll-parentName" name="parentName" label={f.parentName} hint={f.parentHint} autoComplete="name" defaultValue={v.parentName} error={err("parentName")} />
      <TextField {...common} id="enroll-phone" name="phone" label={f.phone} required type="tel" inputMode="tel" autoComplete="tel" placeholder="+995 5XX XX XX XX" defaultValue={v.phone} error={err("phone")} />
      <TextField {...common} id="enroll-email" name="email" label={f.email} required type="email" autoComplete="email" defaultValue={v.email} error={err("email")} />
      <SelectField {...common} id="enroll-course" ref={selectRef} name="course" label={f.course} required defaultValue={v.course ?? ""} error={err("course")}>
        <option value="" disabled>
          {f.chooseCourse}
        </option>
        {courses.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.name} — {c.ageGroup}
          </option>
        ))}
      </SelectField>
      <TextArea {...common} className="sm:col-span-2" id="enroll-message" name="message" label={f.message} defaultValue={v.message} error={err("message")} />
      <div className="sm:col-span-2">
        <button type="submit" disabled={pending} className={buttonClass("solid", "w-full sm:w-auto disabled:opacity-60")}>
          {pending ? f.submitting : f.submit}
        </button>
      </div>
    </form>
  );
}
