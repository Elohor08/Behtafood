const points = Array.from({ length: 16 }, (_, i) => {
  const r = i % 2 === 0 ? 50 : 36;
  const a = (Math.PI / 8) * i - Math.PI / 2;
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
}).join(" ");

/** Eight-point star used as a brand marker (FAQ, footer). Colour comes from `currentColor`. */
export function Star({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <polygon points={points} fill="currentColor" />
    </svg>
  );
}
