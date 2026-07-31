type ProductPlaceholderProps = {
  size?: number;
  className?: string;
};

export function ProductPlaceholder({
  size = 400,
  className,
}: ProductPlaceholderProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 400 400"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="No product image available"
      className={className}
    >
      <title>No image available</title>

      {/* Background, matches --color-surface */}
      <rect width="400" height="400" rx="20" fill="var(--color-surface)" />
      <rect
        x="1"
        y="1"
        width="398"
        height="398"
        rx="19"
        fill="none"
        stroke="var(--color-brand-primary)"
        strokeOpacity="0.08"
      />

      {/* Centered "image" glyph */}
      <g transform="translate(200, 178)">
        <rect
          x="-58"
          y="-46"
          width="116"
          height="92"
          rx="10"
          fill="none"
          stroke="var(--color-brand-secondary)"
          strokeOpacity="0.35"
          strokeWidth="3"
        />
        <circle
          cx="-30"
          cy="-20"
          r="9"
          fill="var(--color-brand-subtle)"
          fillOpacity="0.45"
        />
        <path
          d="M -58 28 L -18 -6 L 10 18 L 32 -2 L 58 28 Z"
          fill="var(--color-brand-subtle)"
          fillOpacity="0.3"
        />
      </g>

      {/* Label */}
      <text
        x="200"
        y="262"
        textAnchor="middle"
        fontFamily="'Nunito', 'Helvetica Neue', Arial, sans-serif"
        fontSize="15"
        fontWeight="600"
        fill="#767f73"
      >
        No Image Available
      </text>
    </svg>
  );
}