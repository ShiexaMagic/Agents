"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayIcon } from "./Icons";

/**
 * Click-to-load YouTube embed: nothing is requested from YouTube until the visitor presses play
 * (faster pages, better privacy). Uses the privacy-enhanced youtube-nocookie.com domain.
 */
export function VideoEmbed({ youtubeId, title, poster, playLabel }: { youtubeId: string; title: string; poster?: string; playLabel: string }) {
  const [active, setActive] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden border border-line bg-black">
        {active ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setActive(true)} className="group absolute inset-0 h-full w-full" aria-label={`${playLabel}: ${title}`}>
            {poster && (
              <Image src={poster} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover opacity-80 transition-opacity group-hover:opacity-100" />
            )}
            <span className="absolute top-1/2 left-1/2 inline-flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-black/60 text-white transition-transform group-hover:scale-110">
              <PlayIcon width={32} height={32} />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 font-semibold">{title}</figcaption>
    </figure>
  );
}
