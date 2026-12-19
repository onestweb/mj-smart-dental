/* ==================================================================
   LOGO (MJ Smart Dental)
   ------------------------------------------------------------------
   <Mark className="size-10" />    the tooth with teal swooshes from the sign
   <Logo tone="dark" />            SMART / DENTAL in wide capitals

   Taken from the practice's own shopfront sign: the tooth outline with
   teal-to-blue swooshes, and the wide SMART DENTAL lettering. The fade
   is part of their real sign, so it stays.
   ================================================================== */

export function Mark({ className = "", line = "#15284A" }: { className?: string; line?: string; diag?: string; heavy?: boolean }) {
  return (
    <svg viewBox="20 4 80 106" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mjfade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3C9C8A" />
          <stop offset="1" stopColor="#22508E" />
        </linearGradient>
      </defs>
      <path d="M30 28 C30 16 44 12 52 18 C56 21 64 21 68 18 C76 12 90 16 90 28 C90 44 84 54 82 70 C80 86 78 104 70 104 C62 104 64 80 60 80 C56 80 58 104 50 104 C42 104 40 86 38 70 C36 54 30 44 30 28 Z" fill="none" stroke={line} strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M54 16 C43 9 25 12 25 29 C25 45 31 56 33 72 C35 89 39 107 50 106 C45 100 44 88 43 72 C41 56 36 45 37 30 C37 21 45 16 54 16 Z" fill="url(#mjfade)" />
      <path d="M60 79 C65 79 64 92 66 103 C71 100 73 92 70 84 C68 79 64 76 60 79 Z" fill="url(#mjfade)" />
      <path d="M60 22 C68 9 86 6 95 16 C86 13 74 15 64 25 Z" fill="url(#mjfade)" />
      <path d="M41 33 C41 26 45 22 51 21" fill="none" stroke={line} strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const ink = tone === "dark" ? "#1f3d7a" : "#ffffff";
  return (
    <span className={`inline-flex items-center gap-[0.22em] ${className}`}>
      <span className="sr-only">MJ Smart Dental</span>
      <Mark className="h-[1.05em] w-auto" line={tone === "dark" ? "#15284A" : "#ffffff"} />
      <span aria-hidden="true" className="f-head flex flex-col font-black uppercase leading-[0.86] [font-stretch:125%]" style={{ color: ink }}>
        <span className="text-[0.6em] tracking-[0.02em]">Smart</span>
        <span className="text-[0.42em] tracking-[0.18em]" style={{ color: tone === "dark" ? "#17766a" : "#5fc2ba" }}>
          Dental
        </span>
      </span>
    </span>
  );
}
