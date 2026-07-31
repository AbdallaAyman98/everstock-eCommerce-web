interface LighthouseIconProps {
  size?: number;
  color?: string;
  className?: string;
}

/**
 * Minimal line-art lighthouse pictogram. Pure stroke paths (no fills, no
 * filters) so it stays crisp and cheap to paint at the small sizes used in
 * status/empty-state badges.
 */
export function LighthouseIcon({
  size = 28,
  color = 'currentColor',
  className,
}: LighthouseIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Lighthouse"
      className={className}
    >
      <title>Lighthouse</title>
      {/* light beams */}
      <path d="M14.6 6 19 4.3" />
      <path d="M14.6 7.6 19.4 8.4" />
      <path d="M9.4 6 5 4.3" />
      <path d="M9.4 7.6 4.6 8.4" />
      {/* roof + lantern room */}
      <path d="M10.4 4.8 12 2.6l1.6 2.2" />
      <path d="M10 4.8h4l-.7 1.8h-2.6z" />
      {/* tower */}
      <path d="M9.6 8.6h4.8l1.5 11.8H8.1z" />
      {/* stripes */}
      <path d="M9.1 12.3h5.8" />
      <path d="M9.5 16.2h5" />
      {/* base */}
      <path d="M6.4 20.4h11.2" />
    </svg>
  );
}