const glyphs = {
  devices: <><path d="M13 16H3V4h18v7M6 20h7m-3-4v4" /><rect x="16" y="12" width="6" height="9" rx="1" /><path d="M19 18.5h.01" /></>,
  quality: <><path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5M7 14v-4m0 3h4m0-3v6m3-6v6m0-3 4-3m-4 3 4 3" /></>,
  live: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="m8 3 4 4 4-4m-6 8 5 2.5-5 2.5v-5Z" /></>,
  football: <><ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(-45 12 12)" /><path d="m9 15 6-6m-5 3 2 2m0-4 2 2" /></>,
  rugby: <><path d="M4 19C2 10 9 3 20 4c1 11-6 18-16 15Z" /><path d="M5 13c2 1 5 4 6 6m2-14c1 2 4 5 6 6m-9 4 5-5" /></>,
  cricket: <><path d="m13 10 6-7 2 2-6 7m-2-2 2 2-8 9-4-3 8-9 2 1Z" /><circle cx="18.5" cy="17.5" r="2" /></>,
  movie: <><path d="M3 11h18v10H3zm0 0-1-4 17-4 1 4-17 4Zm4-5 3 3m3-4 3 3m-6 6 5 2.5-5 2.5v-5Z" /></>,
  series: <><rect x="3" y="8" width="18" height="13" rx="2" /><path d="M7 4h10m-7 8 5 2.5-5 2.5v-5Z" /></>,
  stick: <><rect x="9" y="3" width="6" height="9" rx="1" /><path d="M10 12v3h4v-3m-2 3v3a3 3 0 0 1-3 3H5" /></>,
  tv: <><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M12 17v4m-5 0h10" /></>,
  guide: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18m-13 0v11m4-7h5m-5 3h3" /></>,
  broadband: <><path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-4 4h.01" /></>,
};

export function StreamingIcon({ name, size = 22 }: { name: keyof typeof glyphs; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {glyphs[name]}
    </svg>
  );
}
