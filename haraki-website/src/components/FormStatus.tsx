"use client";

import { useEffect, useRef } from "react";

export function FormSuccess({ title, text, again, onAgain }: { title: string; text: string; again: string; onAgain: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="border-2 border-fg p-8 text-center outline-none animate-fade-up">
      <p className="font-display text-3xl font-bold">{title}</p>
      <p className="mt-3 text-muted">{text}</p>
      <button type="button" onClick={onAgain} className="mt-6 min-h-11 underline underline-offset-4 hover:decoration-2">
        {again}
      </button>
    </div>
  );
}

export function ErrorSummary({ message }: { message: string }) {
  return (
    <p role="alert" className="border-l-4 border-danger bg-surface-2 px-4 py-3 text-sm font-semibold text-danger">
      {message}
    </p>
  );
}
