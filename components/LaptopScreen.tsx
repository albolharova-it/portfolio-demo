import Image, { type StaticImageData } from "next/image";

type LaptopScreenProps = {
  /** Tall screenshot of the whole page, imported from `assets/`. */
  src: StaticImageData;
  /** What the screen shows; also the name of the scrollable region. */
  alt: string;
  className?: string;
};

/**
 * A laptop whose screen shows a whole page that can be scrolled
 * (mouse wheel, touch, or arrow keys after focusing the screen).
 */
export function LaptopScreen({ src, alt, className = "" }: LaptopScreenProps) {
  return (
    <div className={`flex flex-col items-center rounded-card bg-surface p-4 md:p-8 ${className}`}>
      <div className="w-full bg-ink p-2">
        {/* tabIndex makes the scroll area reachable and scrollable with the keyboard */}
        <div
          role="region"
          aria-label={alt}
          tabIndex={0}
          className="aspect-cover w-full overflow-y-auto overscroll-contain bg-canvas outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Image
            src={src}
            alt={alt}
            sizes="(min-width: 768px) 36rem, 100vw"
            className="block h-auto w-full"
          />
        </div>
      </div>
      {/* Laptop base */}
      <div aria-hidden className="h-3 w-full bg-line" />
    </div>
  );
}
