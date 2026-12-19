/* ==================================================================
   BUTTON (the one button for the whole site)
   ------------------------------------------------------------------
   <Button href="/contact">Book now</Button>
   <Button variant="light" href={whatsappHref()} external>WhatsApp us</Button>
   <Button type="submit" variant="sage">Send</Button>

   Props: href (makes it a link), external (new tab), variant
   ("solid" | "sage" | "light" | "ghost"), size ("md" | "lg"),
   onClick, type, className, arrow, children.

   Fast forward (from kopp's "11 buttons", Antimetal): a square-cornered
   bar in wide capitals with an aqua arrow block at its end. On hover
   the block shoots across the whole bar and fills it with racing
   arrows, like the fast-forward on a remote; the label stays on top.
   ================================================================== */

import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: "solid" | "sage" | "light" | "ghost";
  size?: "md" | "lg";
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  arrow?: boolean;
};

const V = {
  solid: { bar: "bg-header-background text-white", sq: "bg-accent", on: "group-hover:text-header-background" },
  sage: { bar: "bg-brand text-white", sq: "bg-white", on: "group-hover:text-brand" },
  light: { bar: "bg-white text-header-background", sq: "bg-accent", on: "group-hover:text-header-background" },
  ghost: { bar: "bg-transparent text-header-background ring-[3px] ring-inset ring-header-background", sq: "bg-header-background", on: "group-hover:text-white" },
};

export function buttonClasses(variant: Props["variant"] = "solid", size: Props["size"] = "md") {
  return `group relative inline-flex items-center overflow-hidden rounded-control f-head wide font-extrabold uppercase tracking-[0.01em] ${
    size === "lg" ? "min-h-16 pl-7 pr-[5.25rem] text-[17px]" : "min-h-13 pl-5 pr-[4.25rem] text-[14px]"
  } ${V[variant].bar}`;
}

const CHEV = (
  <svg viewBox="0 0 24 20" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" aria-hidden="true">
    <path d="M3 2l8 8-8 8M13 2l8 8-8 8" />
  </svg>
);

export default function Button({ children, href, external, variant = "solid", size = "md", type = "button", onClick, className = "", arrow = true }: Props) {
  const w = size === "lg" ? "w-16" : "w-13";
  const inner = (
    <>
      {arrow && (
        <span aria-hidden="true" className={`absolute inset-y-0 right-0 ${w} overflow-hidden transition-[width] duration-500 ease-site group-hover:w-full group-focus-visible:w-full ${V[variant].sq}`}>
          <span className="absolute inset-y-0 right-[1.1rem] flex items-center gap-[1.2rem] text-header-background group-hover:animate-[ffw_.45s_linear_infinite] group-hover:opacity-30">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i}>{CHEV}</span>
            ))}
          </span>
        </span>
      )}
      <span className={`relative z-10 py-2 transition-colors duration-300 ${arrow ? V[variant].on : ""}`}>{children}</span>
    </>
  );
  const cls = `${buttonClasses(variant, size)} ${arrow ? "" : "!pr-6"} ${className}`;
  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
