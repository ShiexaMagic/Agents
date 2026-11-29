"use client";

import type { InputHTMLAttributes, ReactNode, Ref, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const control =
  "mt-2 block w-full min-h-12 rounded-none border border-line bg-bg px-4 py-3 text-base text-fg placeholder:text-muted/70 transition-colors hover:border-fg focus:border-fg aria-[invalid=true]:border-danger";

type Common = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  optionalLabel?: string;
  requiredLabel?: string;
};

function Wrapper({ id, label, error, hint, required, optionalLabel, requiredLabel, children, className = "" }: Common & { children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {required ? (
          <span className="ml-1" aria-hidden="true" title={requiredLabel}>
            *
          </span>
        ) : (
          optionalLabel && <span className="ml-2 text-xs font-normal text-muted">({optionalLabel})</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: string) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

export function TextField({ className, ...p }: Common & { className?: string } & Omit<InputHTMLAttributes<HTMLInputElement>, "id">) {
  const { id, label, error, hint, required, optionalLabel, requiredLabel, ...input } = p;
  return (
    <Wrapper {...{ id, label, error, hint, required, optionalLabel, requiredLabel, className }}>
      <input
        id={id}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={control}
        {...input}
      />
    </Wrapper>
  );
}

export function TextArea({ className, ...p }: Common & { className?: string } & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id">) {
  const { id, label, error, hint, required, optionalLabel, requiredLabel, ...input } = p;
  return (
    <Wrapper {...{ id, label, error, hint, required, optionalLabel, requiredLabel, className }}>
      <textarea
        id={id}
        rows={5}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`${control} resize-y`}
        {...input}
      />
    </Wrapper>
  );
}

export function SelectField({ className, children, ...p }: Common & { className?: string; children: ReactNode; ref?: Ref<HTMLSelectElement> } & Omit<SelectHTMLAttributes<HTMLSelectElement>, "id">) {
  const { id, label, error, hint, required, optionalLabel, requiredLabel, ...input } = p;
  return (
    <Wrapper {...{ id, label, error, hint, required, optionalLabel, requiredLabel, className }}>
      <select
        id={id}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`${control} appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
        }}
        {...input}
      >
        {children}
      </select>
    </Wrapper>
  );
}

/** Invisible to humans; bots that fill every field get silently ignored. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
