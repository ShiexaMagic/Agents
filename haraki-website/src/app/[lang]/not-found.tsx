"use client";

import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { localeFromPathname } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function NotFound() {
  const locale = localeFromPathname(usePathname());
  const t = getDictionary(locale).notFound;
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <Logo className="h-48 opacity-90" />
      <p className="eyebrow mt-10">404</p>
      <h1 className="mt-3 text-4xl font-black sm:text-5xl">{t.title}</h1>
      <p className="mt-4 text-lg text-muted">{t.text}</p>
      <ButtonLink href={`/${locale}`} className="mt-10">
        {t.home}
      </ButtonLink>
    </section>
  );
}
