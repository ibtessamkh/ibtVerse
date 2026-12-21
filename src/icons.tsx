import { asset } from './data'

/* Desktop icons: flat, soft, drawn in SVG so they stay crisp at any size */
const S = { width: 96, height: 96, viewBox: '0 0 96 96' } as const

export function FolderIcon() {
  return (
    <svg {...S} aria-hidden>
      <defs>
        <linearGradient id="fo1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fd0ff" /><stop offset="1" stopColor="#5fa8f2" /></linearGradient>
        <linearGradient id="fo2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe6ff" /><stop offset="1" stopColor="#8fc3f7" /></linearGradient>
      </defs>
      <path d="M10 24a6 6 0 0 1 6-6h20l8 8h36a6 6 0 0 1 6 6v8H10z" fill="url(#fo1)" />
      <rect x="10" y="30" width="76" height="46" rx="6" fill="url(#fo2)" />
      <rect x="10" y="30" width="76" height="3" fill="#fff" opacity=".6" />
    </svg>
  )
}

export function PaperIcon() {
  return (
    <svg {...S} aria-hidden>
      <rect x="16" y="22" width="48" height="50" rx="3" fill="#e9dcc3" transform="rotate(-8 40 47)" />
      <rect x="30" y="20" width="50" height="52" rx="3" fill="#f3e8d2" transform="rotate(6 55 46)" />
      <circle cx="54" cy="26" r="3" fill="#d98a8a" />
      <g stroke="#c9b894" strokeWidth="2" strokeLinecap="round" transform="rotate(6 55 46)"><path d="M38 38h34M38 46h34M38 54h22" /></g>
    </svg>
  )
}

export function BooksIcon() {
  return (
    <svg {...S} aria-hidden>
      <rect x="12" y="62" width="72" height="12" rx="2" fill="#2f5d8a" />
      <rect x="16" y="50" width="66" height="12" rx="2" fill="#e8d8a8" />
      <rect x="10" y="38" width="70" height="12" rx="2" fill="#c4565f" />
      <rect x="18" y="27" width="62" height="11" rx="2" fill="#4f9d80" />
      <rect x="14" y="16" width="60" height="11" rx="2" fill="#f0a54c" />
      <g stroke="#fff" strokeOpacity=".55" strokeWidth="1.5"><path d="M22 68h56M24 56h54M18 44h56M26 32h48M22 21h44" /></g>
    </svg>
  )
}

export function ResumeIcon() {
  return (
    <svg {...S} aria-hidden>
      <rect x="20" y="8" width="56" height="78" rx="4" fill="#f2dcd8" />
      <rect x="20" y="8" width="56" height="78" rx="4" fill="none" stroke="#d9bdb7" />
      <circle cx="48" cy="40" r="15" fill="#fff" />
      <clipPath id="rc"><circle cx="48" cy="40" r="14" /></clipPath>
      <image href={asset('avatar.jpg')} x="34" y="26" width="28" height="28" clipPath="url(#rc)" preserveAspectRatio="xMidYMid slice" />
      <g stroke="#cba9a2" strokeWidth="2.4" strokeLinecap="round"><path d="M30 66h36M30 74h26" /></g>
      <circle cx="30" cy="16" r="2.2" fill="#d98a8a" />
    </svg>
  )
}

export function NotebookIcon() {
  return (
    <svg {...S} aria-hidden>
      <defs><linearGradient id="nb1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4b4d5c" /><stop offset="1" stopColor="#23242d" /></linearGradient></defs>
      <rect x="18" y="10" width="54" height="76" rx="5" fill="url(#nb1)" />
      <rect x="64" y="10" width="6" height="76" fill="#ff5d9e" opacity=".9" />
      <rect x="28" y="22" width="30" height="4" rx="2" fill="#fff" opacity=".7" />
      <rect x="28" y="30" width="22" height="3" rx="1.5" fill="#fff" opacity=".4" />
      <g transform="rotate(32 70 62)"><rect x="66" y="34" width="7" height="46" rx="3" fill="#8b5cf6" /><path d="M66 80h7l-3.5 8z" fill="#f0d9b5" /></g>
    </svg>
  )
}

export function ShieldIcon() {
  return (
    <svg {...S} aria-hidden>
      <defs><linearGradient id="sh1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8edf5" /><stop offset="1" stopColor="#8c97ad" /></linearGradient></defs>
      <path d="M48 8 82 20v24c0 22-14 36-34 44C28 80 14 66 14 44V20z" fill="url(#sh1)" />
      <path d="M48 16 74 25v19c0 17-10 28-26 35C32 72 22 61 22 44V25z" fill="#1f2a44" />
      <rect x="37" y="43" width="22" height="18" rx="3" fill="#ff5d9e" />
      <path d="M41 43v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#ff5d9e" strokeWidth="4" strokeLinecap="round" />
      <circle cx="48" cy="52" r="2.6" fill="#fff" />
    </svg>
  )
}

export function GlobeIcon() {
  return (
    <svg {...S} aria-hidden>
      <defs><radialGradient id="gl1" cx=".35" cy=".3"><stop offset="0" stopColor="#bfe4ff" /><stop offset="1" stopColor="#3f86d8" /></radialGradient></defs>
      <circle cx="48" cy="48" r="34" fill="url(#gl1)" />
      <g fill="#7fcf8f"><path d="M30 30c8-4 14 0 12 8-3 6-12 4-14 12-6-6-6-14 2-20z" /><path d="M56 50c6-2 12 2 10 10-2 7-9 9-13 5-4-5-3-13 3-15z" /></g>
      <g fill="none" stroke="#fff" strokeOpacity=".5"><ellipse cx="48" cy="48" rx="14" ry="34" /><path d="M14 48h68" /></g>
    </svg>
  )
}

export function MailIcon() {
  return (
    <svg {...S} aria-hidden>
      <defs><linearGradient id="ml1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#e6ecf7" /></linearGradient></defs>
      <rect x="10" y="24" width="76" height="52" rx="7" fill="url(#ml1)" stroke="#c8d3e6" />
      <path d="m12 28 36 26 36-26" fill="none" stroke="#7d9ee0" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="74" cy="26" r="9" fill="#ff5d9e" /><path d="M74 21v10M69 26h10" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

/* Dock glyphs */
const g = { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', stroke: '#fff', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
export const Glyph = {
  folder: <svg {...g}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>,
  cake: <svg {...g}><path d="M4 20h16M5 20v-7h14v7M4 13c2-2 4 2 6 0s4 2 6 0 3 2 4 0M12 9V6M12 4.5l.01.01" /></svg>,
  nails: <svg {...g}><path d="M12 3c3 2 5 5 5 9a5 5 0 0 1-10 0c0-4 2-7 5-9zM12 9v5" /></svg>,
  car: <svg {...g}><path d="M4 15v-3l2-5h12l2 5v3zM4 15v3M20 15v3M7 12h10" /><circle cx="8" cy="15" r="1" /><circle cx="16" cy="15" r="1" /></svg>,
  note: <svg {...g}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></svg>,
  cv: <svg {...g}><path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5" /></svg>,
  mail: <svg {...g}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>,
  linkedin: <svg {...g}><path d="M7 10v7M7 7v.01M11 17v-7M11 13a3 3 0 0 1 6 0v4" /></svg>,
  campus: <svg {...g}><path d="M3 10 12 5l9 5-9 5zM7 12.5V17c0 1.5 2.5 3 5 3s5-1.5 5-3v-4.5" /></svg>,
}
