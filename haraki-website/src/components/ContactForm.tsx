"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { submitContact } from "@/lib/actions";
import { contactFields, validateContact } from "@/lib/validation";
import { buttonClass } from "./Button";
import { Honeypot, TextArea, TextField } from "./FormFields";
import { ErrorSummary, FormSuccess } from "./FormStatus";
import { useValidatedForm } from "./useValidatedForm";

export function ContactForm({ dict }: { dict: Dictionary }) {
  const [key, setKey] = useState(0);
  return <ContactFormInner key={key} dict={dict} onReset={() => setKey((k) => k + 1)} />;
}

function ContactFormInner({ dict, onReset }: { dict: Dictionary; onReset: () => void }) {
  const f = dict.form;
  const { state, formAction, pending, errors, hasErrors, onSubmit, onChange } = useValidatedForm(
    submitContact,
    validateContact,
    contactFields,
    "contact",
  );

  if (state.status === "success") {
    return <FormSuccess title={f.successTitle} text={f.contactSuccess} again={f.sendAnother} onAgain={onReset} />;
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
      <TextField {...common} id="contact-name" name="name" label={f.name} required autoComplete="name" defaultValue={v.name} error={err("name")} />
      <TextField {...common} id="contact-email" name="email" label={f.email} required type="email" autoComplete="email" defaultValue={v.email} error={err("email")} />
      <TextField {...common} id="contact-phone" name="phone" label={f.phone} type="tel" inputMode="tel" autoComplete="tel" defaultValue={v.phone} error={err("phone")} />
      <TextField {...common} id="contact-subject" name="subject" label={f.subject} defaultValue={v.subject} error={err("subject")} />
      <TextArea {...common} className="sm:col-span-2" id="contact-message" name="message" label={f.message} required defaultValue={v.message} error={err("message")} />
      <div className="sm:col-span-2">
        <button type="submit" disabled={pending} className={buttonClass("solid", "w-full sm:w-auto disabled:opacity-60")}>
          {pending ? f.submitting : f.submit}
        </button>
      </div>
    </form>
  );
}
