import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { GlobalLoadingOverlay } from '../components/GlobalLoadingOverlay';

type LoadingOverlayContextValue = {
  showLoader: (message?: string) => void;
  hideLoader: () => void;
};

const LoadingOverlayContext =
  createContext<LoadingOverlayContextValue | null>(null);

export function LoadingOverlayProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState<string | undefined>(undefined);

  // A counter rather than a boolean, so two overlapping calls (e.g. two
  // requests in flight at once) don't hide the overlay the moment the
  // first one resolves while the second is still loading.
  const activeRequests = useRef(0);

  const showLoader = useCallback((loaderMessage?: string) => {
    activeRequests.current += 1;
    if (loaderMessage) {
      setMessage(loaderMessage);
    }
    setIsVisible(true);
  }, []);

  const hideLoader = useCallback(() => {
    activeRequests.current = Math.max(0, activeRequests.current - 1);
    if (activeRequests.current === 0) {
      setIsVisible(false);
      setMessage(undefined);
    }
  }, []);

  const value = useMemo(
    () => ({ showLoader, hideLoader }),
    [showLoader, hideLoader]
  );

  return (
    <LoadingOverlayContext.Provider value={value}>
      {children}
      <GlobalLoadingOverlay isVisible={isVisible} message={message} />
    </LoadingOverlayContext.Provider>
  );
}

export function useLoadingOverlay() {
  const context = useContext(LoadingOverlayContext);

  if (!context) {
    throw new Error(
      'useLoadingOverlay must be used within a LoadingOverlayProvider'
    );
  }

  return context;
}