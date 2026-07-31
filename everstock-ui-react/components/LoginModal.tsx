import { useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import '../styles/login-modal-style.css';
import { LoadingSpinner } from './LoadingSpinner';
import { loginApi } from '../api/authApi';
import { useAuth } from '../context/AuthContext';
import { getCurrentUser } from '../api/meApi';

type LoginModalProps = {
  onClose: () => void;
};

const REDIRECT_DELAY_MS = 2400;

export function LoginModal({ onClose }: LoginModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoginSuccessful, setIsLoginSuccessful] = useState(false);
  const [authedUsername, setAuthedUsername] = useState('');

  const navigate = useNavigate();
  const { login } = useAuth();

  const modalRef = useRef<HTMLDivElement | null>(null);
  const redirectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
  });

  const clearRedirectTimeout = () => {
    if (redirectTimeoutRef.current) {
      clearTimeout(redirectTimeoutRef.current);
      redirectTimeoutRef.current = null;
    }
  };

  const closeModal = () => {
    clearRedirectTimeout();
    onClose();
  };

  const canCloseModal = !isLoading && !errorMessage;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && canCloseModal) {
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [canCloseModal]);

  useEffect(() => {
    return () => {
      clearRedirectTimeout();
    };
  }, []);

  const handleLoginSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    clearRedirectTimeout();

    const identifier = formData.identifier.trim();
    const password = formData.password;

    if (!identifier || !password) {
      setErrorMessage('Username/email and password are required.');
      return;
    }

    setErrorMessage('');
    setIsLoginSuccessful(false);
    setIsLoading(true);

    try {
      const loginResponse = await loginApi({
        identifier,
        password,
      });

      if (!loginResponse.data?.accessToken) {
        throw new Error('Login response did not include an access token.');
      }

      const accessToken = loginResponse.data.accessToken;

      localStorage.setItem('accessToken', accessToken);

      const currentUser = await getCurrentUser();

      login(accessToken, currentUser);

      setAuthedUsername(currentUser?.username || 'there');
      setIsLoginSuccessful(true);

      redirectTimeoutRef.current = setTimeout(() => {
        closeModal();
      }, REDIRECT_DELAY_MS);
    } catch {
      clearRedirectTimeout();
      setIsLoginSuccessful(false);
      setErrorMessage('Invalid username/email or password.');
    } finally {
      setIsLoading(false);
    }
  };

  const initial =
    authedUsername.trim().charAt(0).toUpperCase() || 'U';

  return (
    <div
      className="login__overlay"
      onClick={(e) => {
        if (
          canCloseModal &&
          modalRef.current &&
          !modalRef.current.contains(e.target as Node)
        ) {
          closeModal();
        }
      }}
    >
      <div
        ref={modalRef}
        className={`login__form_container${
          isLoginSuccessful ? ' login__form_container--success' : ''
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={
          isLoginSuccessful ? 'success-title' : 'login-title'
        }
        onClick={(e) => e.stopPropagation()}
      >
        {isLoginSuccessful ? (
          <div className="success">
            <div className="success__icon_wrap">
              <div className="success__icon_glow" aria-hidden="true" />

              <svg
                className="success__check"
                viewBox="0 0 80 80"
                aria-hidden="true"
              >
                <circle
                  className="success__check_circle"
                  cx="40"
                  cy="40"
                  r="36"
                />

                <path
                  className="success__check_path"
                  d="M24 41l11 11 21-21"
                />
              </svg>
            </div>

            <div className="success__greeting">
              <span className="success__avatar" aria-hidden="true">
                {initial}
              </span>

              <div className="success__greeting_text">
                <span className="success__greeting_name">
                  Hi, {authedUsername}
                </span>

                <span className="success__badge">
                  <ShieldCheck size={13} />
                  Secure Login Confirmed
                </span>
              </div>
            </div>

            <h2 id="success-title" className="success__title">
              Welcome Back!
            </h2>

            <p className="success__message">
              Your account has been verified successfully.
              You&apos;re ready to continue shopping.
            </p>

            <span className="success__meta">
              Signed in just now · Session active
            </span>

            <button
              type="button"
              className="success__cta"
              onClick={closeModal}
            >
              Continue Shopping
            </button>

            <div className="success__redirect">
              <span className="success__redirect_text">
                Redirecting you back to your shopping experience...
              </span>

              <div className="success__progress_track">
                <div
                  className="success__progress_bar"
                  style={
                    {
                      '--redirect-duration': `${REDIRECT_DELAY_MS}ms`,
                    } as React.CSSProperties
                  }
                />
              </div>
            </div>
          </div>
        ) : (
          <>
            <button
              type="button"
              className="close__modal_button"
              onClick={closeModal}
              aria-label="Close login modal"
              disabled={isLoading}
            >
              ×
            </button>

            <h2 id="login-title" className="login__title">
              Welcome Back
            </h2>

            <p className="login__subtitle">
              Sign in to your account
            </p>

            <form
              className="login__form"
              onSubmit={handleLoginSubmit}
            >
              <div className="form__group">
                <label htmlFor="identifier">
                  Username or Email
                </label>

                <input
                  id="identifier"
                  name="identifier"
                  type="text"
                  value={formData.identifier}
                  disabled={isLoading}
                  autoComplete="username"
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      identifier: e.target.value,
                    }))
                  }
                />
              </div>

              <div className="form__group">
                <label htmlFor="password">
                  Password
                </label>

                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  disabled={isLoading}
                  autoComplete="current-password"
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                />
              </div>

              {errorMessage && (
                <p className="login__error">{errorMessage}</p>
              )}

              <div className="login__options">
                <a href="/unavailable">Forgot Password?</a>
              </div>

              <button
                type="submit"
                className="login__submit_button"
                disabled={isLoading}
              >
                {isLoading && <LoadingSpinner />}
                <span>{isLoading ? 'Logging in...' : 'Login'}</span>
              </button>
            </form>

            <div className="login__footer">
              <span>Don&apos;t have an account?</span>

              <button
                type="button"
                className="login__footer_button"
                onClick={() => {
                  closeModal();
                  navigate('/register');
                }}
              >
                Create Account
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}