import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "outline" | "ghost";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold tracking-wide transition-colors duration-200 rounded-none";
const variants: Record<Variant, string> = {
  solid: "bg-accent text-accent-fg border-2 border-accent hover:bg-transparent hover:text-fg",
  outline: "border-2 border-fg text-fg hover:bg-fg hover:text-bg",
  ghost: "text-fg underline decoration-1 underline-offset-4 hover:decoration-2 px-0",
};

export function buttonClass(variant: Variant = "solid", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

export function ButtonLink({
  variant = "solid",
  className = "",
  children,
  external,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; children: ReactNode; external?: boolean }) {
  if (external) {
    return (
      <a
        href={String(props.href)}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass(variant, className)}
        aria-label={props["aria-label"]}
      >
        {children}
      </a>
    );
  }
  return (
    <Link {...props} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}
