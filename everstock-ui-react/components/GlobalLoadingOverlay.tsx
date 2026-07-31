import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { LoadingSpinner } from './LoadingSpinner';
import '../styles/global-loading-overlay-style.css';

type GlobalLoadingOverlayProps = {
  isVisible: boolean;
  message?: string;
};

export function GlobalLoadingOverlay({
  isVisible,
  message,
}: GlobalLoadingOverlayProps) {
  // Lock page scroll while the overlay is up, restore it on hide/unmount.
  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible]);

  if (!isVisible) {
    return null;
  }

  return createPortal(
    <div
      className="global-loading__overlay"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="global-loading__content">
        {/*
          NOTE: assumes LoadingSpinner accepts `size` ('sm' | 'md' | 'lg')
          and an `onAccent` boolean that applies the loading-spinner--on-accent
          modifier (white arc, for contrast against this tinted backdrop).
          Adjust the prop names below to match your actual component API.
        */}
        <LoadingSpinner size="lg"/>

        {message && (
          <p className="global-loading__message">{message}</p>
        )}
      </div>
    </div>,
    document.body
  );
}