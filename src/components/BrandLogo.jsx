import { useId } from "react";

export default function BrandLogo({ className = "logo-img", compact = false }) {
  const uid = useId().replace(/:/g, "");
  const goldGradId = `nj-gold-${uid}`;
  const goldSheenId = `nj-sheen-${uid}`;

  return (
    <span className="brand-lockup">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--logo-gold-1)" />
            <stop offset="28%" stopColor="var(--logo-gold-2)" />
            <stop offset="58%" stopColor="var(--logo-gold-3)" />
            <stop offset="82%" stopColor="var(--logo-gold-4)" />
            <stop offset="100%" stopColor="var(--logo-gold-1)" />
          </linearGradient>
          <linearGradient id={goldSheenId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--logo-gold-2)" />
            <stop offset="50%" stopColor="var(--logo-gold-1)" />
            <stop offset="100%" stopColor="var(--logo-gold-3)" />
          </linearGradient>
        </defs>

        {/* Outer Crescent */}
        <path
          d="M 78.5 17.5 A 43 43 0 1 0 78.5 82.5"
          fill="none"
          stroke={`url(#${goldGradId})`}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Inner Concentric Crescent */}
        <path
          d="M 76.2 22.2 A 38 38 0 1 0 76.2 77.8"
          fill="none"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.62"
        />

        {/* Monogram N & j */}
        <text
          x="19"
          y="64"
          fill={`url(#${goldGradId})`}
          className="brand-mono-n"
        >
          N
        </text>
        <text
          x="60"
          y="67"
          fill={`url(#${goldGradId})`}
          className="brand-mono-j"
        >
          j
        </text>

        {/* 4-point Diamond Star accent */}
        <path
          d="M 86 46.5 L 87.4 49.1 L 90 50.5 L 87.4 51.9 L 86 54.5 L 84.6 51.9 L 82 50.5 L 84.6 49.1 Z"
          fill={`url(#${goldSheenId})`}
          opacity="0.9"
        />
      </svg>

      {!compact && (
        <span className="logo-text">
          Nikhil <span className="la">Jadhav</span>
        </span>
      )}
    </span>
  );
}
