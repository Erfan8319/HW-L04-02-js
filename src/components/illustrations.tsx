// Hand-built flat illustrations for the app's illustration-based theme.
// Palette pulled from the Tailwind tokens: violet #6d5ae8 / #8f7ef9, coral #ff7a56, plus soft lavender surfaces.

function Blob({ className, d }: { className?: string; d: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

/** Soft decorative blob shapes used as ambient backdrop behind hero illustrations. */
export function BlobBackdrop({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <Blob
        className="absolute -top-10 -right-16 h-64 w-64 fill-amber-500/15"
        d="M45.3,-58.6C58.5,-49.8,68.5,-34.8,71.9,-18.4C75.3,-2,71.9,15.9,63.2,30.6C54.4,45.4,40.2,57.1,24.1,63.6C7.9,70.1,-10.3,71.4,-27.1,66.1C-43.9,60.9,-59.3,49.1,-67.2,33.6C-75.1,18.1,-75.5,-1,-69.5,-17.4C-63.6,-33.9,-51.4,-47.6,-37,-56.4C-22.6,-65.2,-11.3,-69,3.5,-74.3C18.3,-79.6,32.1,-67.4,45.3,-58.6Z"
        transform="translate(100 100)"
      />
      <Blob
        className="absolute -bottom-16 -left-10 h-56 w-56 fill-coral-500/15"
        d="M39.6,-51.2C50.4,-42.6,57.5,-29.1,61.6,-14.5C65.7,0.1,66.8,15.8,60.7,28.5C54.6,41.2,41.3,50.9,26.8,57.4C12.3,63.9,-3.4,67.2,-18.6,64.1C-33.8,61,-48.5,51.5,-57.5,38.1C-66.5,24.7,-69.8,7.4,-67.1,-8.7C-64.4,-24.8,-55.7,-39.7,-43.3,-48.4C-30.9,-57.1,-15.5,-59.6,-0.3,-59.3C14.8,-59,29.6,-56,39.6,-51.2Z"
        transform="translate(100 100)"
      />
    </div>
  )
}

/** Large hero illustration for the login / register split-screen panel: two people building a task board. */
export function AuthIllustration() {
  return (
    <svg viewBox="0 0 480 420" className="w-full max-w-md" role="img" aria-label="افرادی در حال سازمان‌دهی وظایف روی یک تخته">
      <ellipse cx="240" cy="380" rx="170" ry="16" className="fill-amber-500/10" />

      {/* board */}
      <rect x="120" y="70" width="240" height="190" rx="16" className="fill-white stroke-ink-600" strokeWidth="2" />
      <rect x="120" y="70" width="240" height="34" rx="16" className="fill-amber-500" />
      <circle cx="140" cy="87" r="5" className="fill-white/70" />
      <circle cx="156" cy="87" r="5" className="fill-white/70" />
      <circle cx="172" cy="87" r="5" className="fill-white/70" />

      {/* columns */}
      <rect x="134" y="118" width="60" height="120" rx="8" className="fill-ink-900" />
      <rect x="210" y="118" width="60" height="90" rx="8" className="fill-ink-900" />
      <rect x="286" y="118" width="60" height="150" rx="8" className="fill-ink-900" />

      {/* cards */}
      <rect x="140" y="128" width="48" height="14" rx="4" className="fill-coral-500" />
      <rect x="140" y="148" width="48" height="14" rx="4" className="fill-amber-400" />
      <rect x="140" y="168" width="30" height="14" rx="4" className="fill-ink-600" />

      <rect x="216" y="128" width="48" height="14" rx="4" className="fill-amber-400" />
      <rect x="216" y="148" width="34" height="14" rx="4" className="fill-ink-600" />

      <rect x="292" y="128" width="48" height="14" rx="4" className="fill-emerald-400" />
      <rect x="292" y="148" width="48" height="14" rx="4" className="fill-emerald-400" />
      <rect x="292" y="168" width="30" height="14" rx="4" className="fill-ink-600" />
      <rect x="292" y="188" width="48" height="14" rx="4" className="fill-coral-500" />

      {/* left person */}
      <g transform="translate(46 200)">
        <ellipse cx="30" cy="150" rx="34" ry="8" className="fill-mist-100/5" />
        <rect x="6" y="70" width="48" height="70" rx="18" className="fill-amber-500" />
        <circle cx="30" cy="46" r="26" className="fill-coral-400" />
        <path d="M8 46a22 22 0 0 1 44 0" className="fill-white" />
        <rect x="4" y="34" width="52" height="16" rx="8" className="fill-mist-200" />
        <circle cx="56" cy="96" r="10" className="fill-coral-400" />
        <rect x="52" y="88" width="26" height="10" rx="5" className="fill-coral-400" />
      </g>

      {/* right person, arm raised holding a checkmark card */}
      <g transform="translate(340 190)">
        <ellipse cx="30" cy="160" rx="34" ry="8" className="fill-mist-100/5" />
        <rect x="6" y="80" width="48" height="70" rx="18" className="fill-mist-200" />
        <circle cx="30" cy="56" r="26" className="fill-amber-400" />
        <rect x="0" y="44" width="60" height="18" rx="9" className="fill-mist-100" />
        <rect x="-6" y="40" width="30" height="12" rx="6" className="fill-amber-400" />
        <rect x="-18" y="10" width="34" height="34" rx="8" className="fill-white stroke-ink-600" strokeWidth="2" />
        <path d="M-12 27l6 6 12-12" className="stroke-emerald-500" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* floating accents */}
      <circle cx="100" cy="90" r="6" className="fill-coral-400" />
      <circle cx="392" cy="120" r="5" className="fill-amber-400" />
      <rect x="80" y="300" width="16" height="16" rx="4" className="fill-amber-400/60" transform="rotate(18 88 308)" />
      <rect x="380" y="290" width="14" height="14" rx="4" className="fill-coral-400/60" transform="rotate(-14 387 297)" />
    </svg>
  )
}

type EmptyStateVariant = 'projects' | 'tasks' | 'users'

/** Compact empty-state illustration, one variant per content type. */
export function EmptyStateIllustration({ variant, className = 'h-40 w-40' }: { variant: EmptyStateVariant; className?: string }) {
  if (variant === 'projects') {
    return (
      <svg viewBox="0 0 160 160" className={className} role="img" aria-label="هنوز پروژه‌ای وجود ندارد">
        <ellipse cx="80" cy="132" rx="52" ry="8" className="fill-amber-500/10" />
        <rect x="34" y="40" width="92" height="72" rx="12" className="fill-white stroke-ink-600" strokeWidth="2" />
        <rect x="34" y="40" width="92" height="22" rx="12" className="fill-amber-400" />
        <rect x="48" y="76" width="64" height="8" rx="4" className="fill-ink-700" />
        <rect x="48" y="92" width="40" height="8" rx="4" className="fill-ink-700" />
        <circle cx="118" cy="106" r="18" className="fill-coral-500" />
        <path d="M111 106h14M118 99v14" className="stroke-white" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  }
  if (variant === 'users') {
    return (
      <svg viewBox="0 0 160 160" className={className} role="img" aria-label="هنوز عضوی ثبت نشده است">
        <ellipse cx="80" cy="132" rx="52" ry="8" className="fill-amber-500/10" />
        <circle cx="58" cy="66" r="22" className="fill-amber-400" />
        <rect x="30" y="92" width="56" height="38" rx="16" className="fill-amber-500" />
        <circle cx="104" cy="72" r="16" className="fill-coral-400" />
        <rect x="82" y="94" width="44" height="32" rx="14" className="fill-coral-500" />
        <circle cx="122" cy="50" r="10" className="fill-white stroke-ink-600" strokeWidth="2" />
        <path d="M118 50h8M122 46v8" className="stroke-amber-500" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 160 160" className={className} role="img" aria-label="تسکی در این وضعیت نیست">
      <ellipse cx="80" cy="132" rx="48" ry="8" className="fill-amber-500/10" />
      <rect x="42" y="34" width="76" height="94" rx="12" className="fill-white stroke-ink-600" strokeWidth="2" />
      <rect x="60" y="26" width="40" height="16" rx="6" className="fill-amber-400" />
      <rect x="56" y="58" width="48" height="8" rx="4" className="fill-ink-700" />
      <rect x="56" y="74" width="32" height="8" rx="4" className="fill-ink-700" />
      <rect x="56" y="90" width="40" height="8" rx="4" className="fill-ink-700" />
      <circle cx="112" cy="104" r="17" className="fill-emerald-400" />
      <path d="M105 104l5 5 10-10" className="stroke-white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
