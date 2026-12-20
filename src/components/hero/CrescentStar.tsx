interface CrescentStarProps {
  className?: string;
}

export function CrescentStar({ className }: CrescentStarProps) {
  return (
    <svg
      viewBox="0 0 520 520"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle architectural meridian rings */}
      <circle
        data-crescent-ring
        cx="260"
        cy="260"
        r="242"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="0.8"
      />
      <circle
        data-crescent-ring
        cx="260"
        cy="260"
        r="198"
        stroke="#D4AF37"
        strokeOpacity="0.22"
        strokeWidth="0.75"
        strokeDasharray="3 7"
      />
      <line
        data-crescent-ring
        x1="260"
        y1="8"
        x2="260"
        y2="512"
        stroke="currentColor"
        strokeOpacity="0.08"
        strokeWidth="0.75"
      />
      <line
        data-crescent-ring
        x1="8"
        y1="260"
        x2="512"
        y2="260"
        stroke="currentColor"
        strokeOpacity="0.08"
        strokeWidth="0.75"
      />

      {/* Mathematically proportioned Crescent (tilted upward-right per national emblem) */}
      <g transform="translate(260 260) rotate(-32) translate(-260 -260)">
        <path
          data-crescent-path
          d="M 284 128 A 136 136 0 1 0 284 392 A 112 112 0 1 1 284 128 Z"
          fill="#D4AF37"
          fillOpacity="0.11"
          stroke="#D4AF37"
          strokeOpacity="0.48"
          strokeWidth="1.15"
        />

        {/* Five-pointed Heraldic Star */}
        <path
          data-star-path
          d="M 332 214 L 341.8 241.5 L 370.9 242.2 L 347.8 259.9 L 356.1 287.8 L 332 271.2 L 307.9 287.8 L 316.2 259.9 L 293.1 242.2 L 322.2 241.5 Z"
          fill="#F5F1E8"
          fillOpacity="0.14"
          stroke="#D4AF37"
          strokeOpacity="0.58"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
