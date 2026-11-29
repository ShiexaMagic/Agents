import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  id,
  as: Tag = "h2",
  children,
}: {
  eyebrow?: string;
  title: string;
  id?: string;
  as?: "h1" | "h2";
  children?: ReactNode;
}) {
  return (
    <div className="mb-10 max-w-3xl sm:mb-14">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <Tag
        id={id}
        className={`ink-underline font-bold ${Tag === "h1" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl"}`}
      >
        {title}
      </Tag>
      {children && <div className="mt-5 text-lg text-muted">{children}</div>}
    </div>
  );
}

/** Page header band used at the top of inner pages. */
export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <Container className="relative py-16 sm:py-24">
        <div className="animate-fade-up">
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 className="ink-underline text-4xl font-bold sm:text-5xl lg:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">{intro}</p>}
        </div>
      </Container>
    </header>
  );
}
