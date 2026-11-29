"use client";

import { useActionState, useRef, useState, type FormEvent } from "react";
import type { FormState } from "@/lib/actions";
import type { ErrorCode } from "@/lib/validation";

type Action = (prev: FormState, form: FormData) => Promise<FormState>;
type Validate = (form: FormData) => { errors: Partial<Record<string, ErrorCode>>; ok: boolean };

/**
 * Wires a server action to a form with instant client-side validation.
 * The server re-validates everything (never trust the browser).
 */
export function useValidatedForm(action: Action, validate: Validate, fieldOrder: readonly string[], idPrefix: string) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" } as FormState);
  const [clientErrors, setClientErrors] = useState<Partial<Record<string, ErrorCode>> | null>(null);
  const [lastState, setLastState] = useState(state);
  const summaryRef = useRef<HTMLParagraphElement>(null);

  // When a new server response arrives, server errors take over from client errors.
  if (state !== lastState) {
    setLastState(state);
    setClientErrors(null);
  }

  const errors = clientErrors ?? state.errors ?? {};

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const result = validate(new FormData(e.currentTarget));
    if (!result.ok) {
      e.preventDefault();
      setClientErrors(result.errors);
      const first = fieldOrder.find((f) => result.errors[f]);
      if (first) document.getElementById(`${idPrefix}-${first}`)?.focus();
    } else {
      setClientErrors({});
    }
  };

  /** Clear a field's error as soon as the user edits it. */
  const onChange = (e: FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name;
    if (name && errors[name]) {
      const next = { ...errors };
      delete next[name];
      setClientErrors(next);
    }
  };

  const hasErrors = Object.values(errors).some(Boolean);
  return { state, formAction, pending, errors, hasErrors, onSubmit, onChange, summaryRef };
}
