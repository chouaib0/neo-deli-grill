"use client";

export default function Stars({ rating = 4.8, size = 20, className = "" }) {
  const pct = Math.min(100, Math.max(0, (rating / 5) * 100));
  const Star = ({ filled }) => (
    <svg
      viewBox="0 0 24 24"
      className="shrink-0"
      style={{ width: size, height: size }}
      fill={filled ? "#ffb25e" : "none"}
      stroke={filled ? "#ffb25e" : "#5b5348"}
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M12 2.25l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 17.36l-5.9 3.07 1.13-6.58L2.45 9.19l6.6-.96L12 2.25z" />
    </svg>
  );

  return (
    <div className={`relative inline-flex ${className}`} aria-label={`${rating}/5`}>
      <div className="flex gap-0.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} filled={false} />
        ))}
      </div>
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${pct}%` }}
      >
        <div className="flex gap-0.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} filled={true} />
          ))}
        </div>
      </div>
    </div>
  );
}
