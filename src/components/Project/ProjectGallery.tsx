"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/utils/cn";

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  buttonLabel: string;
};

type ProjectGalleryProps = {
  images: GalleryImage[];
  href?: string;
  label: string;
  sizes: string;
  priority?: boolean;
};

const include = (list: number[], index: number) => (list.includes(index) ? list : [...list, index]);

const pad = (value: number) => String(value).padStart(2, "0");

export function ProjectGallery({ images, href, label, sizes, priority = false }: ProjectGalleryProps) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(0);
  const [mounted, setMounted] = useState([0]);
  const [ready, setReady] = useState([0]);

  const preload = (index: number) => setMounted((current) => include(current, index));

  const select = (index: number) => {
    preload(index);
    setActive(index);
    if (ready.includes(index)) setVisible(index);
  };

  const settle = (index: number) => {
    setReady((current) => include(current, index));
    if (index === active) setVisible(index);
  };

  return (
    <div className="border-b border-border bg-bg-subtle">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[2.15/1] overflow-hidden"
      >
        {images.map(
          (image, index) =>
            mounted.includes(index) && (
              <span
                key={image.src}
                className={cn(
                  "absolute inset-0 transition-opacity duration-300 ease-out",
                  index === visible ? "z-10 opacity-100" : "opacity-0 delay-300"
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={sizes}
                  priority={priority && index === 0}
                  onLoad={() => settle(index)}
                  onError={() => settle(index)}
                  className="object-cover object-top brightness-[0.82] saturate-[0.9] transition-[transform,filter] duration-700 ease-out-expo group-hover:scale-[1.03] group-hover:brightness-100 group-hover:saturate-100"
                />
              </span>
            )
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-linear-to-t from-bg-elevated via-bg-elevated/20 to-transparent transition-opacity duration-500 group-hover:opacity-60"
        />
      </a>

      <div className="flex flex-col gap-2.5 border-t border-border px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-4">
        <div role="group" aria-label={label} className="flex flex-wrap gap-2">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              aria-pressed={index === active}
              aria-label={image.buttonLabel}
              onClick={() => select(index)}
              onPointerEnter={() => preload(index)}
              onFocus={() => preload(index)}
              className={cn(
                "relative h-11 min-w-11 flex-1 cursor-pointer overflow-hidden rounded-md border bg-bg transition-[border-color,opacity] duration-200 sm:h-12 sm:w-24 sm:flex-none",
                index === active
                  ? "border-accent opacity-100"
                  : "border-border-strong opacity-55 hover:opacity-100 focus-visible:opacity-100"
              )}
            >
              <Image src={image.src} alt="" fill sizes="96px" className="object-cover object-top" />
            </button>
          ))}
        </div>

        <p aria-live="polite" className="font-mono text-xs text-fg-subtle">
          <span aria-hidden="true">
            <span className="text-fg-muted">{pad(active + 1)}</span> / {pad(images.length)}
            <span className="mx-2">·</span>
          </span>
          <span className="text-fg-muted">{images[active].caption}</span>
        </p>
      </div>
    </div>
  );
}
