// Jednostavne SVG ikonice (bez dodatnih biblioteka)
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function CartIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" {...base} aria-hidden="true">
      <path d="M3 6h5l4 20h20l4-14H10" />
      <path d="M13 12l2 10M18 12l1 10M23 12v10M28 12l-1 10M33 12l-2 10M11 17h23" strokeWidth="1" />
      <circle cx="15" cy="32" r="2.2" />
      <circle cx="29" cy="32" r="2.2" />
    </svg>
  );
}

export function UserIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" {...base} aria-hidden="true">
      <circle cx="20" cy="20" r="18" />
      <circle cx="20" cy="15" r="6" />
      <path d="M8 32c3-6 7-8 12-8s9 2 12 8" />
    </svg>
  );
}

export function SearchIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </svg>
  );
}

export function FacebookIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" {...base} aria-hidden="true">
      <rect x="2" y="2" width="26" height="26" rx="2" />
      <path d="M19 9h-2.5A2.5 2.5 0 0 0 14 11.5V28M11 16h7" />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" {...base} aria-hidden="true">
      <rect x="2" y="2" width="26" height="26" rx="7" />
      <circle cx="15" cy="15" r="6" />
      <circle cx="22.5" cy="7.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function TiktokIcon() {
  return (
    <svg width="30" height="34" viewBox="0 0 30 34" {...base} strokeWidth="2" aria-hidden="true">
      <path d="M17 2v20a6 6 0 1 1-6-6" />
      <path d="M17 2c1 5 4 8 9 8" />
    </svg>
  );
}
