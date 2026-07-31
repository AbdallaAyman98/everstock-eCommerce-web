import '../styles/loading-spinner-style.css';

type LoadingSpinnerProps = {
  size?: 'sm' | 'md' | 'lg';
};

export function LoadingSpinner({
  size = 'md',
}: LoadingSpinnerProps) {
  return (
    
    <div
      className={`loading-spinner loading-spinner--${size}`}
      aria-label="Loading"
      aria-busy="true"
    />
  );
}