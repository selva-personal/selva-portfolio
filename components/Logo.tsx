import { profile } from "@/data/resume";

/** The S mark: one ribbon folded twice. Also drawn in app/icon.svg. */
export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 36 40"
      height={size}
      width={size * 0.9}
      fill="none"
      strokeWidth="9"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mark-a" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#7a22ff" />
          <stop offset="1" stopColor="#d95cff" />
        </linearGradient>
        <linearGradient id="mark-b" x1="1" y1="0" x2="0" y2="1">
          <stop stopColor="#7a3bff" />
          <stop offset="1" stopColor="#2f7bff" />
        </linearGradient>
      </defs>
      <path
        d="M22 20h2.5a7.5 7.5 0 0 1 0 15H4"
        stroke="url(#mark-b)"
        strokeLinejoin="round"
      />
      <path
        d="M32 5H11.500a7.500 7.500 0 0 0 0 15H23"
        stroke="url(#mark-a)"
        strokeLinecap="butt"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <a
      href="#home"
      className="flex min-h-11 items-center gap-3 text-xl font-bold tracking-tight"
    >
      <LogoMark />
      {profile.name}
    </a>
  );
}
