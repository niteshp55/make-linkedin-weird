import type { SVGProps } from "react";

type DecorProps = SVGProps<SVGSVGElement>;

export function MarkerUnderline({ className = "", ...props }: DecorProps) {
  return (
    <svg
      viewBox="0 0 320 24"
      preserveAspectRatio="none"
      className={className}
      fill="none"
      {...props}
    >
      <path
        d="M4 14 C 60 4, 130 22, 200 10 S 300 18, 316 8"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MarkerCircle({ className = "", ...props }: DecorProps) {
  return (
    <svg viewBox="0 0 220 80" className={className} fill="none" {...props}>
      <path
        d="M16 40 C 20 14, 90 8, 150 12 C 210 16, 218 56, 180 68 C 130 80, 30 78, 14 56 C 6 44, 10 28, 22 22"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Scribble({ className = "", ...props }: DecorProps) {
  return (
    <svg viewBox="0 0 120 60" className={className} fill="none" {...props}>
      <path
        d="M4 30 Q 20 4, 36 30 T 68 30 T 100 30 T 132 30"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Squiggle({ className = "", ...props }: DecorProps) {
  return (
    <svg viewBox="0 0 200 20" preserveAspectRatio="none" className={className} fill="none" {...props}>
      <path
        d="M2 10 q 10 -8 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0 t 20 0"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowCurly({ className = "", ...props }: DecorProps) {
  return (
    <svg viewBox="0 0 140 100" className={className} fill="none" {...props}>
      <path
        d="M10 12 C 40 8, 70 22, 80 50 C 86 70, 70 86, 50 84"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M50 84 l 12 -4 M50 84 l 8 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Star({ className = "", ...props }: DecorProps) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="currentColor" {...props}>
      <path d="M30 2 L36 22 L56 22 L40 34 L46 54 L30 42 L14 54 L20 34 L4 22 L24 22 Z" />
    </svg>
  );
}

export function Asterisk({ className = "", ...props }: DecorProps) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" {...props}>
      <line x1="30" y1="6" x2="30" y2="54" />
      <line x1="9" y1="18" x2="51" y2="42" />
      <line x1="51" y1="18" x2="9" y2="42" />
    </svg>
  );
}

export function Burst({ className = "", ...props }: DecorProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="currentColor" {...props}>
      <path d="M100 0 L114 60 L160 18 L142 76 L200 70 L150 100 L200 130 L142 124 L160 182 L114 140 L100 200 L86 140 L40 182 L58 124 L0 130 L50 100 L0 70 L58 76 L40 18 L86 60 Z" />
    </svg>
  );
}

export function Eye({ className = "", ...props }: DecorProps) {
  return (
    <svg viewBox="0 0 60 30" className={className} fill="none" {...props}>
      <path d="M2 15 C 14 2, 46 2, 58 15 C 46 28, 14 28, 2 15 Z" stroke="currentColor" strokeWidth="3" />
      <circle cx="30" cy="15" r="6" fill="currentColor" />
    </svg>
  );
}

export function Heart({ className = "", ...props }: DecorProps) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="currentColor" {...props}>
      <path d="M30 52 C 8 36, 2 22, 14 14 C 22 8, 30 14, 30 22 C 30 14, 38 8, 46 14 C 58 22, 52 36, 30 52 Z" />
    </svg>
  );
}

// fake screenshot graph — a believable analytics-y line
export function FakeChart({
  className = "",
  label = "Impressions",
  trend = "up",
}: {
  className?: string;
  label?: string;
  trend?: "up" | "spike" | "wobble";
}) {
  const paths: Record<string, string> = {
    up: "M4 70 L 30 66 L 56 60 L 82 54 L 108 46 L 134 38 L 160 28 L 186 18 L 212 12",
    spike: "M4 72 L 40 70 L 70 68 L 100 60 L 130 40 L 150 18 L 180 14 L 210 10",
    wobble: "M4 56 L 30 50 L 56 58 L 82 44 L 108 50 L 134 36 L 160 42 L 186 26 L 212 30",
  };
  return (
    <div className={`paper-card overflow-hidden ${className}`}>
      <div className="flex items-center justify-between border-b-2 border-ink bg-paper-deep px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest">
        <span>{label}</span>
        <span className="text-pink">● live</span>
      </div>
      <svg viewBox="0 0 216 84" className="block h-32 w-full bg-cream">
        {[16, 32, 48, 64].map((y) => (
          <line key={y} x1="0" x2="216" y1={y} y2={y} stroke="#161311" strokeOpacity="0.08" strokeDasharray="2 3" />
        ))}
        <path d={paths[trend]} stroke="#2a3bff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d={`${paths[trend]} L 212 80 L 4 80 Z`}
          fill="#2a3bff"
          fillOpacity="0.08"
        />
      </svg>
      <div className="border-t-2 border-ink bg-cream px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-ink-soft">
        last 28 days
      </div>
    </div>
  );
}
