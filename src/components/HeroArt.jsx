// Simple illustration for the dashboard banner (graduation cap on books), drawn with SVG.
function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 220 150" aria-hidden="true">
      <ellipse cx="110" cy="138" rx="86" ry="8" fill="rgba(31,61,43,0.14)" />
      <rect x="40" y="104" width="140" height="26" rx="4" fill="var(--primary)" />
      <rect x="46" y="108" width="128" height="4" fill="color-mix(in srgb, var(--primary) 55%, white)" />
      <rect x="50" y="80" width="120" height="24" rx="4" fill="var(--blue)" />
      <rect x="56" y="84" width="108" height="4" fill="color-mix(in srgb, var(--blue) 55%, white)" />
      <rect x="58" y="58" width="104" height="22" rx="4" fill="var(--gold)" />
      <rect x="64" y="62" width="92" height="4" fill="var(--gold-soft)" />
      <path d="M110 14 L182 40 L110 66 L38 40 Z" fill="var(--sidebar)" />
      <path d="M72 52 V68 Q110 86 148 68 V52 L110 66 Z" fill="var(--primary-dark)" />
      <line x1="170" y1="43" x2="170" y2="72" stroke="var(--gold)" strokeWidth="3" />
      <circle cx="170" cy="76" r="5" fill="var(--gold)" />
    </svg>
  );
}

export default HeroArt;
