import Link from "next/link";

export type NavItem =
  | { label: string; href: string; disabled?: false; disabledReason?: never }
  | { label: string; href?: string; disabled: true; disabledReason: string };

export type NavProps = {
  items: NavItem[];
  /** href of the current page or section; marked with aria-current. */
  current?: string;
  label?: string;
  /** Items in a column below `lg` (for a mobile menu panel) and in a row from `lg`. */
  stacked?: boolean;
  /** Called when an item is chosen (e.g. to close the mobile menu). */
  onNavigate?: () => void;
};

/* inline-block py-3: tap target at least 44px high in the open mobile menu, py-2 (24px+) in the row from lg */
const link =
  "inline-block py-3 lg:py-2 uppercase underline-offset-4 transition-colors hover:underline " +
  "rounded-control outline-accent focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * Main site navigation. The current item is underlined and marked with `aria-current`.
 * Disabled items are plain text with a reason next to them.
 */
export function Nav({ items, current, label = "Main", stacked = false, onNavigate }: NavProps) {
  return (
    <nav aria-label={label}>
      <ul
        className={
          stacked
            ? "flex flex-col items-start gap-2 text-body lg:flex-row lg:flex-wrap lg:items-baseline lg:gap-6"
            : "flex flex-wrap items-baseline gap-6 text-body"
        }
      >
        {items.map((item) =>
          item.disabled ? (
            <li key={item.label} className="flex items-baseline gap-2 text-ink-muted">
              <span aria-disabled="true" className="cursor-not-allowed uppercase">
                {item.label}
              </span>
              <span className="text-caption">({item.disabledReason})</span>
            </li>
          ) : (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={item.href === current ? "page" : undefined}
                className={`${link} text-ink ${item.href === current ? "underline" : ""}`}
              >
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

export type MenuButtonProps = {
  open: boolean;
  /** id of the panel the button opens (`aria-controls`). */
  controls: string;
  onClick: () => void;
  /** Labels in the page language; default English. */
  openLabel?: string;
  closeLabel?: string;
};

/**
 * Icon button that opens and closes the menu panel below `lg`; hidden from `lg`. Tap target 48px.
 * The icon changes (three lines / cross); the name for screen readers is `openLabel` / `closeLabel`.
 */
export function MenuButton({ open, controls, onClick, openLabel = "Menu", closeLabel = "Close" }: MenuButtonProps) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      onClick={onClick}
      className={
        "inline-flex items-center justify-center rounded-control border border-ink-muted p-3 " +
        "text-accent transition-colors hover:border-accent hover:bg-accent hover:text-canvas " +
        "outline-accent focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden"
      }
    >
      <span className="sr-only">{open ? closeLabel : openLabel}</span>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
      </svg>
    </button>
  );
}
