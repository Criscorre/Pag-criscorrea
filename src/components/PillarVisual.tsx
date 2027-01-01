import type { ValuePillar } from '../data/siteData';

interface PillarVisualProps {
  id: ValuePillar['id'];
}

export function PillarVisual({ id }: PillarVisualProps) {
  if (id === 'diagnostico') {
    return (
      <svg viewBox="0 0 220 76" className="pillar-svg" aria-hidden="true">
        <line x1="20" y1="20" x2="108" y2="38" stroke="rgba(237,242,246,0.28)" strokeWidth="1.5" />
        <line x1="20" y1="56" x2="108" y2="38" stroke="rgba(237,242,246,0.28)" strokeWidth="1.5" />
        <line x1="108" y1="38" x2="196" y2="38" stroke="#DBFE01" strokeWidth="2" />
        <circle cx="20" cy="20" r="5" fill="#172731" stroke="#EDF2F6" strokeWidth="1.5" />
        <circle cx="20" cy="56" r="5" fill="#172731" stroke="#EDF2F6" strokeWidth="1.5" />
        <circle cx="108" cy="38" r="7" fill="#DBFE01" />
        <circle cx="196" cy="38" r="5" fill="#FF2801" />
      </svg>
    );
  }

  if (id === 'eficiencia') {
    return (
      <svg viewBox="0 0 220 76" className="pillar-svg" aria-hidden="true">
        <rect x="14" y="24" width="38" height="28" rx="4" fill="none" stroke="rgba(237,242,246,0.35)" strokeWidth="1.5" />
        <rect x="91" y="24" width="38" height="28" rx="4" fill="rgba(219,254,1,0.12)" stroke="#DBFE01" strokeWidth="1.8" />
        <rect x="168" y="24" width="38" height="28" rx="4" fill="none" stroke="#FF2801" strokeWidth="1.5" />
        <line x1="52" y1="38" x2="91" y2="38" stroke="#DBFE01" strokeWidth="1.8" strokeDasharray="3 3" />
        <line x1="129" y1="38" x2="168" y2="38" stroke="#DBFE01" strokeWidth="1.8" />
      </svg>
    );
  }

  if (id === 'inteligencia') {
    return (
      <svg viewBox="0 0 220 76" className="pillar-svg" aria-hidden="true">
        <line x1="16" y1="62" x2="204" y2="62" stroke="rgba(237,242,246,0.18)" strokeWidth="1" />
        <rect x="24" y="42" width="14" height="20" rx="2" fill="rgba(237,242,246,0.22)" />
        <rect x="52" y="34" width="14" height="28" rx="2" fill="rgba(237,242,246,0.32)" />
        <rect x="80" y="38" width="14" height="24" rx="2" fill="rgba(219,254,1,0.45)" />
        <rect x="108" y="22" width="14" height="40" rx="2" fill="#DBFE01" />
        <rect x="136" y="26" width="14" height="36" rx="2" fill="rgba(255,40,1,0.78)" />
        <path
          d="M 24 44 L 60 32 L 90 36 L 116 18 L 194 12"
          fill="none"
          stroke="#EDF2F6"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="194" cy="12" r="4" fill="#DBFE01" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 76" className="pillar-svg" aria-hidden="true">
      <rect x="86" y="18" width="48" height="40" rx="6" fill="rgba(219,254,1,0.12)" stroke="#DBFE01" strokeWidth="1.8" />
      <circle cx="110" cy="38" r="7" fill="#DBFE01" />
      <line x1="28" y1="38" x2="86" y2="38" stroke="rgba(237,242,246,0.32)" strokeWidth="1.5" />
      <line x1="134" y1="38" x2="192" y2="38" stroke="#FF2801" strokeWidth="1.8" />
      <circle cx="24" cy="38" r="5" fill="#172731" stroke="#EDF2F6" strokeWidth="1.5" />
      <circle cx="196" cy="38" r="5" fill="#FF2801" />
    </svg>
  );
}
