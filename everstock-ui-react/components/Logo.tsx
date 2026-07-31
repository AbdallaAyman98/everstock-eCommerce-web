import { Link } from 'react-router-dom';

interface LogoProps {
  height?: number;
  color?: string;
  className?: string;
}

export function Logo({
  height = 40,
  color = '#ffffff',
  className,
}: LogoProps) {
  return (
    <Link
      to="/"
      aria-label="Go to homepage"
      className="logo-link"
    >
      <svg
        viewBox="0 0 480 90"
        className={className}
        style={{
          zIndex: 99999,
          height,
          width: 'auto',
          display: 'block',
        }}
      >
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          fill={color}
          style={{
            fontFamily: 'Pacifico, cursive',
            fontSize: '72px',
          }}
        >
          Everstock
        </text>
      </svg>
    </Link>
  );
}