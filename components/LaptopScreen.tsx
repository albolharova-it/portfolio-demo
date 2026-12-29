"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";
import { Button } from "./Button";

type LaptopScreenProps = {
  /** Tall screenshot of the whole page, imported from `assets/`. */
  src: StaticImageData;
  /** What the screen shows; also the name of the scrollable region. */
  alt: string;
  /** Hint on the screen until the visitor scrolls it, e.g. «Scroll down». */
  scrollHint: string;
  /** Text of the magnifier button, e.g. «Magnify». */
  zoomLabel: string;
  /** Text of the button that closes the magnified view, e.g. «Close». */
  closeLabel: string;
  className?: string;
};

/**
 * A laptop whose screen shows a whole page that can be scrolled
 * (mouse wheel, touch, or arrow keys after focusing the screen).
 * The magnifier button opens the same page at full size in a dialog.
 */
export function LaptopScreen({ src, alt, scrollHint, zoomLabel, closeLabel, className = "" }: LaptopScreenProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  // The hint disappears as soon as the screen has been scrolled a little.
  const [scrolled, setScrolled] = useState(false);

  return (
    <div className={`flex flex-col items-center gap-4 rounded-card bg-surface p-4 md:p-8 ${className}`}>
      <div className="w-full">
        <div className="bg-ink p-2">
          <div className="relative">
            {/* tabIndex makes the scroll area reachable and scrollable with the keyboard */}
            <div
              role="region"
              aria-label={alt}
              tabIndex={0}
              onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 8)}
              className="aspect-cover w-full overflow-y-auto overscroll-contain bg-canvas outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <Image src={src} alt={alt} sizes="(min-width: 768px) 36rem, 100vw" className="block h-auto w-full" />
            </div>
            <p
              aria-hidden
              className={`pointer-events-none absolute inset-x-0 bottom-4 mx-auto flex w-fit items-center gap-2 rounded-control bg-accent px-4 py-2 text-caption uppercase text-canvas transition-opacity ${scrolled ? "opacity-0" : "opacity-100"}`}
            >
              {scrollHint}
              <svg viewBox="0 0 24 24" className="size-4 motion-safe:animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </p>
          </div>
        </div>
        {/* Laptop base */}
        <div aria-hidden className="h-3 w-full bg-line" />
      </div>

      <Button size="sm" onClick={() => dialog.current?.showModal()}>
        <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.5 15.5 21 21M10.5 8v5M8 10.5h5" />
        </svg>
        {zoomLabel}
      </Button>

      {/* showModal() gives focus trap, Esc to close and a backdrop for free */}
      <dialog
        ref={dialog}
        aria-label={alt}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        className="m-auto h-full max-h-full w-full max-w-full bg-canvas p-0 text-ink backdrop:bg-ink"
      >
        <div className="flex h-full flex-col">
          <div className="flex justify-end p-4 md:p-6">
            <Button size="sm" onClick={() => dialog.current?.close()}>
              {closeLabel}
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 pb-8 md:px-8">
            {/* Full pixel size, centred: details are readable without squinting */}
            <Image
              src={src}
              alt={alt}
              sizes="(min-width: 1024px) 54rem, 100vw"
              className="mx-auto block h-auto w-full max-w-3xl"
            />
          </div>
        </div>
      </dialog>
    </div>
  );
}
