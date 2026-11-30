"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronIcon, CloseIcon } from "./Icons";

export type GalleryItem = {
  src: string;
  large: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** CSS object-position for the thumbnail crop */
  position?: string;
  credit?: string;
};
type Labels = { openImage: string; close: string; previous: string; next: string; imageOf: string };

/**
 * Responsive photo grid + accessible lightbox built on the native <dialog> element
 * (focus is trapped and restored by the browser, Esc closes).
 * Keys: ← / → navigate, Esc closes. Touch: swipe left/right.
 */
/**
 * layout "mosaic": the gallery page grid; "posters": portrait posters (one large, the rest small);
 * "strip": uniform 3:2 thumbnails (photos on a performance page).
 */
export function Gallery({
  items,
  labels,
  layout = "mosaic",
  sizes = "(min-width: 768px) 33vw, 50vw",
}: {
  items: GalleryItem[];
  labels: Labels;
  layout?: "mosaic" | "posters" | "strip" | "thumbs";
  sizes?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchX = useRef<number | null>(null);
  const openedFrom = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const count = items.length;
  const go = useCallback((delta: number) => setIndex((i) => (i === null ? i : (i + delta + count) % count)), [count]);

  const open = (i: number) => {
    openedFrom.current = i;
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setIndex(null);
      if (openedFrom.current !== null) triggerRefs.current[openedFrom.current]?.focus();
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const current = index === null ? null : items[index];
  const counter =
    index === null ? "" : labels.imageOf.replace("{current}", String(index + 1)).replace("{total}", String(count));

  return (
    <>
      <ul
        className={
          layout === "posters" || layout === "thumbs" ? "grid grid-cols-3 gap-2" : layout === "strip" ? "grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3" : "grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3"
        }
      >
        {items.map((item, i) => (
          <li
            key={item.src}
            className={
              layout === "posters"
                ? i === 0
                  ? "col-span-3 aspect-[4/5]"
                  : "aspect-[4/5]"
                : layout === "thumbs"
                  ? "aspect-[4/5]"
                  : layout === "strip"
                  ? "aspect-[3/2]"
                  : i % 5 === 0
                    ? "col-span-2 md:col-span-1 md:row-span-2"
                    : ""
            }
          >
            <button
              ref={(el) => {
                triggerRefs.current[i] = el;
              }}
              type="button"
              onClick={() => open(i)}
              aria-label={`${labels.openImage}: ${item.caption}`}
              aria-haspopup="dialog"
              className={`group relative block h-full w-full overflow-hidden border border-line bg-surface ${layout === "mosaic" ? "min-h-40 sm:min-h-56" : ""}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={layout === "posters" ? (i === 0 ? "(min-width: 1024px) 22rem, 100vw" : "8rem") : layout === "thumbs" ? "8rem" : sizes}
                style={item.position ? { objectPosition: item.position } : undefined}
                className={`object-cover transition duration-700 group-hover:scale-105 ${layout === "mosaic" ? "grayscale group-hover:grayscale-0" : ""}`}
              />
              <span className="absolute inset-x-0 bottom-0 translate-y-full bg-black/80 px-3 py-2 text-left text-sm text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                {item.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current?.caption ?? labels.openImage}
        className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-white backdrop:bg-black/90"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {current && (
          <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <p className="text-sm text-white/80" aria-live="polite">
                {counter}
              </p>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="inline-flex h-11 w-11 items-center justify-center border border-white/40 hover:bg-white hover:text-black focus-visible:outline-white"
                aria-label={labels.close}
              >
                <CloseIcon />
              </button>
            </div>
            <figure className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-14 pb-6 sm:px-20">
              <div className="relative flex-1">
                <Image
                  key={current.large}
                  src={current.large}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className="animate-fade-up object-contain"
                />
              </div>
              <figcaption className="mt-4 text-center text-sm text-white/90">
                {current.caption}
                {current.credit && <span className="mt-1 block text-xs text-white/60">{current.credit}</span>}
              </figcaption>
            </figure>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={labels.previous}
              className="absolute top-1/2 left-2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/40 bg-black/50 hover:bg-white hover:text-black focus-visible:outline-white sm:left-4"
            >
              <ChevronIcon dir="left" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={labels.next}
              className="absolute top-1/2 right-2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/40 bg-black/50 hover:bg-white hover:text-black focus-visible:outline-white sm:right-4"
            >
              <ChevronIcon />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
