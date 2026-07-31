import { useEffect, useState } from 'react';

import { registerApi, type RegisterRequest } from '../api/authApi.ts';
import {
  checkEmailAvailabilityApi,
  checkUsernameAvailabilityApi,
} from '../api/profileApi.ts';
import {LegalModal} from './LegalModal';

import { BirthDateSelector } from './BirthDateSelector';
import { FormField } from './FormField.tsx';
import { LoginModal } from './LoginModal';
import { PasswordRequirements } from './PasswordRequirements';

type AvailabilityStatus =
  | 'idle'
  | 'checking'
  | 'available'
  | 'taken'
  | 'error';

const AVAILABILITY_CHECK_DELAY_MS = 500;
const SUCCESS_MESSAGE_DURATION_MS = 5000;
const LOGIN_MODAL_DELAY_MS = 3000;

const USERNAME_REGEX = /^[a-zA-Z0-9_.-]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EGYPT_PHONE_REGEX = /^01[0125]\d{8}$/;

export function RegisterForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyPolicyAccepted, setPrivacyPolicyAccepted] =
    useState(false);
  const [birthDateKey, setBirthDateKey] = useState(0);

  const [usernameStatus, setUsernameStatus] =
    useState<AvailabilityStatus>('idle');
  const [emailStatus, setEmailStatus] =
    useState<AvailabilityStatus>('idle');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
const [legalModalTab, setLegalModalTab] = useState<
  'privacy' | 'terms' | null
>(null);
  const normalizedUsername = username.trim();
  const normalizedEmail = email.trim();
  const normalizedPhoneNumber = phoneNumber.trim();

  const isUsernameFormatValid =
    normalizedUsername.length >= 3 &&
    normalizedUsername.length <= 50 &&
    USERNAME_REGEX.test(normalizedUsername);

  const isEmailFormatValid =
    EMAIL_REGEX.test(normalizedEmail) &&
    normalizedEmail.length <= 254;

  const isPhoneNumberValid =
    EGYPT_PHONE_REGEX.test(normalizedPhoneNumber);

  const hasBirthDate = birthDate.trim().length > 0;

  const isAvailabilityChecking =
    usernameStatus === 'checking' ||
    emailStatus === 'checking';

  const canSubmit =
    !isSubmitting &&
    !isAvailabilityChecking &&
    hasBirthDate &&
    isPhoneNumberValid &&
    usernameStatus === 'available' &&
    emailStatus === 'available' &&
    password === confirmPassword &&
    termsAccepted &&
    privacyPolicyAccepted;

  useEffect(() => {
    if (!isUsernameFormatValid) {
      setUsernameStatus('idle');
      return;
    }

    const timeoutId = window.setTimeout(async () => {
      try {
        setUsernameStatus('checking');

        const result =
          await checkUsernameAvailabilityApi(normalizedUsername);

        setUsernameStatus(result.available ? 'available' : 'taken');
      } catch {
        setUsernameStatus('error');
      }
    }, AVAILABILITY_CHECK_DELAY_MS);

    return () => window.clearTimeout(timeoutId);
  }, [normalizedUsername, isUsernameFormatValid]);

  useEffect(() => {
    if (!isEmailFormatValid) {
      setEmailStatus('idle');
      return;
    }

    const timeoutId = window.setTimeout(async () => {
      try {
        setEmailStatus('checking');

        const result =
          await checkEmailAvailabilityApi(normalizedEmail);

        setEmailStatus(result.available ? 'available' : 'taken');
      } catch {
        setEmailStatus('error');
      }
    }, AVAILABILITY_CHECK_DELAY_MS);

    return () => window.clearTimeout(timeoutId);
  }, [normalizedEmail, isEmailFormatValid]);

  useEffect(() => {
    if (!successMessage) return;

    const timeoutId = window.setTimeout(() => {
      setSuccessMessage('');
    }, SUCCESS_MESSAGE_DURATION_MS);

    return () => window.clearTimeout(timeoutId);
  }, [successMessage]);

  function resetForm() {
    setFirstName('');
    setLastName('');
    setUsername('');
    setEmail('');
    setPhoneNumber('');
    setBirthDate('');
    setPassword('');
    setConfirmPassword('');
    setTermsAccepted(false);
    setPrivacyPolicyAccepted(false);
    setUsernameStatus('idle');
    setEmailStatus('idle');
    setBirthDateKey((current) => current + 1);
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!canSubmit) return;

    const request: RegisterRequest = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: normalizedUsername,
      email: normalizedEmail,
      phoneNumber: normalizedPhoneNumber,
      password,
      confirmPassword,
      birthDate,
      termsAccepted,
      privacyPolicyAccepted,
    };

    try {
      setIsSubmitting(true);

      await registerApi(request);
      resetForm();

      setSuccessMessage(
        'Registration successful! Please check your email to activate your account.'
      );

      window.setTimeout(() => {
        setIsLoginModalOpen(true);
      }, LOGIN_MODAL_DELAY_MS);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {successMessage && (
        <div className="notification-popup notification-popup--success">
          <div className="notification-popup__icon">✓</div>

          <div className="notification-popup__content">
            <h3 className="notification-popup__title">
              Registration Successful
            </h3>

            <p className="notification-popup__message">
              Please check your email to activate your account.
            </p>
          </div>

          <button
            type="button"
            className="notification-popup__close"
            onClick={() => setSuccessMessage('')}
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      )}

      <section className="register-form-container">
        <div className="register-form__header">
          <h2>Create Account</h2>
          <p>Fill in your information below to get started.</p>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="register-form__grid">
            <FormField
              id="firstName"
              name="firstName"
              label="First Name"
              value={firstName}
              onChange={setFirstName}
            />

            <FormField
              id="lastName"
              name="lastName"
              label="Last Name"
              value={lastName}
              onChange={setLastName}
            />

            <FormField
              id="username"
              name="username"
              label="Username"
              value={username}
              onChange={setUsername}
              requirements={[
                {
                  label: 'At least 3 characters',
                  isValid: normalizedUsername.length >= 3,
                },
                {
                  label: 'Maximum 50 characters',
                  isValid: normalizedUsername.length <= 50,
                },
                {
                  label: 'Letters, numbers, dot, dash, underscore only',
                  isValid: USERNAME_REGEX.test(normalizedUsername),
                },
                {
                  label:
                    usernameStatus === 'checking'
                      ? 'Checking username availability'
                      : 'Username is available',
                  isValid: usernameStatus === 'available',
                },
              ]}
            />

            {usernameStatus === 'taken' && (
              <p className="field-status field-status--error">
                Username is already taken.
              </p>
            )}

            {usernameStatus === 'error' && (
              <p className="field-status field-status--error">
                Could not check username availability.
              </p>
            )}

            <FormField
              id="email"
              name="email"
              label="Email"
              type="email"
              value={email}
              onChange={setEmail}
              requirements={[
                {
                  label: 'Valid email format',
                  isValid: EMAIL_REGEX.test(normalizedEmail),
                },
                {
                  label: 'Maximum 254 characters',
                  isValid: normalizedEmail.length <= 254,
                },
                {
                  label:
                    emailStatus === 'checking'
                      ? 'Checking email availability'
                      : 'Email is available',
                  isValid: emailStatus === 'available',
                },
              ]}
            />

            {emailStatus === 'taken' && (
              <p className="field-status field-status--error">
                Email is already registered.
              </p>
            )}

            {emailStatus === 'error' && (
              <p className="field-status field-status--error">
                Could not check email availability.
              </p>
            )}

            <FormField
              id="phoneNumber"
              name="phoneNumber"
              label="Phone Number"
              type="tel"
              value={phoneNumber}
              onChange={setPhoneNumber}
              requirements={[
                {
                  label: 'Must be 11 digits',
                  isValid: normalizedPhoneNumber.length === 11,
                },
                {
                  label: 'Must start with 010, 011, 012, or 015',
                  isValid: /^01[0125]/.test(normalizedPhoneNumber),
                },
              ]}
            />

            <div className="register-field register-field--full">
              <BirthDateSelector
                key={birthDateKey}
                value={birthDate}
                onChange={setBirthDate}
              />
            </div>

            <FormField
              id="password"
              name="password"
              label="Password"
              type="password"
              value={password}
              onChange={setPassword}
            />

            <FormField
              id="confirmPassword"
              name="confirmPassword"
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              requirements={[
                {
                  label: 'Passwords match',
                  isValid:
                    confirmPassword.length > 0 &&
                    password === confirmPassword,
                },
              ]}
            />
          </div>

          <PasswordRequirements
            password={password}
            username={username}
            email={email}
          />

       <div className="register-form__agreements">
      <label className="register-checkbox">
        <input
          type="checkbox"
          checked={termsAccepted}
          onChange={(event) =>
            setTermsAccepted(event.target.checked)
          }
          required
        />

        <span>
          I agree to the{' '}
          <button
            type="button"
            className="legal-link"
            onClick={() => setLegalModalTab('terms')}
          >
            Terms & Conditions
          </button>
        </span>
      </label>

      <label className="register-checkbox">
        <input
          type="checkbox"
          checked={privacyPolicyAccepted}
          onChange={(event) =>
            setPrivacyPolicyAccepted(event.target.checked)
          }
          required
        />

        <span>
          I agree to the{' '}
          <button
            type="button"
            className="legal-link"
            onClick={() => setLegalModalTab('privacy')}
          >
            Privacy Policy
          </button>
        </span>
      </label>
    </div>

          <button
            type="submit"
            className="register-submit-button"
            disabled={!canSubmit}
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </button>

          <div className="register-form__footer">
            <span>Already have an account?</span>

            <button
              type="button"
              className="register-form__login-button"
              onClick={() => setIsLoginModalOpen(true)}
            >
              Sign In
            </button>
          </div>
        </form>
      </section>

      {legalModalTab && (
      <LegalModal
        tab={legalModalTab}
        onClose={() => setLegalModalTab(null)}
      />
    )}

      {isLoginModalOpen && (
        <LoginModal onClose={() => setIsLoginModalOpen(false)} />
      )}
    </>
  );
}