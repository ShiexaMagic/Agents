"use client";

import type { ReactNode } from "react";
import { buttonClass } from "./Button";

/** Pre-selects a course in the enrollment form below and moves focus to the form. */
export function EnrollButton({ course, label, children }: { course: string; label: string; children: ReactNode }) {
  return (
    <a
      href={`?course=${course}#enroll`}
      aria-label={label}
      className={buttonClass("outline", "w-full")}
      onClick={(e) => {
        const select = document.getElementById("enroll-course") as HTMLSelectElement | null;
        if (!select) return;
        e.preventDefault();
        select.value = course;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        history.replaceState(null, "", `?course=${course}#enroll`);
        const form = document.getElementById("enroll");
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        form?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        document.getElementById("enroll-studentName")?.focus({ preventScroll: true });
      }}
    >
      {children}
    </a>
  );
}
