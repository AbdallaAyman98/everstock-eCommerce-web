import { useEffect, useRef } from 'react';
import '../styles/legal-modal.css';

type LegalTab = 'privacy' | 'terms';

interface LegalModalProps {
  tab?: LegalTab;
  onClose: () => void;
}

export function LegalModal({ tab = 'privacy', onClose }: LegalModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="legal-backdrop"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label={tab === 'privacy' ? 'Privacy policy' : 'Terms of use'}
    >
      <div className="legal-modal" ref={dialogRef}>

        {/* Header */}
        <div className="legal-modal__header">
          <div className="legal-modal__title-row">
            <div className="legal-modal__icon" aria-hidden="true">
              {tab === 'privacy' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              )}
            </div>
            <div>
              <h2 className="legal-modal__title">
                {tab === 'privacy' ? 'Privacy policy' : 'Terms of use'}
              </h2>
              <p className="legal-modal__subtitle">Test automation environment · Not for real data</p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="legal-modal__close"
            onClick={onClose}
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Warning banner */}
        <div className="legal-modal__warning">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            strokeLinejoin="round" aria-hidden="true">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>
            This is a test automation site. Do not register with real personal data,
            real email addresses, or passwords you actually use.
          </span>
        </div>

        {/* Content */}
        <div className="legal-modal__body">
          {tab === 'privacy' ? <PrivacyContent /> : <TermsContent />}
        </div>

        {/* Footer */}
        <div className="legal-modal__footer">
          <button
            type="button"
            className="legal-modal__close-btn"
            onClick={onClose}
          >
            Got it, close
          </button>
        </div>

      </div>
    </div>
  );
}


function PrivacyContent() {
  return (
    <>
      <section className="legal-section">
        <h3 className="legal-section__heading">What this site is</h3>
        <p className="legal-section__body">
          This platform exists solely for automated testing and QA purposes. It simulates
          a real e-commerce experience so test scripts can register accounts, place orders,
          and exercise checkout flows in a controlled environment.
        </p>
      </section>

      <section className="legal-section">
        <h3 className="legal-section__heading">Data we collect</h3>
        <p className="legal-section__body">
          Any data entered into this site — names, email addresses, addresses, payment
          details — is stored in a test database. This data is not encrypted to production
          standards, is not treated as confidential, and may be wiped at any time without
          notice.
        </p>
      </section>

      <section className="legal-section">
        <h3 className="legal-section__heading">What you must not enter</h3>
        <ul className="legal-list">
          <li>Your real name or the name of any real person</li>
          <li>A real or active email address you own or have access to</li>
          <li>A real phone number or home address</li>
          <li>Any password you use on any other service</li>
          <li>Real payment card numbers or financial details</li>
          <li>Any information belonging to another individual</li>
        </ul>
      </section>

      <section className="legal-section">
        <h3 className="legal-section__heading">Recommended test data</h3>
        <p className="legal-section__body">
          Use obviously fake identifiers such as <code>testuser@example.com</code>,
          placeholder names like <em>Test User</em>, and passwords like <code>Test@1234</code>
          that you do not use anywhere else. Use fake card numbers provided by your
          payment gateway's sandbox documentation.
        </p>
      </section>

      <section className="legal-section">
        <h3 className="legal-section__heading">Data retention</h3>
        <p className="legal-section__body">
          Test data is retained only as long as the current test cycle requires.
          The database may be reset between test runs, deployments, or on a scheduled
          basis. Do not rely on any data persisting across sessions.
        </p>
      </section>

      <section className="legal-section">
        <h3 className="legal-section__heading">No liability</h3>
        <p className="legal-section__body">
          If you choose to enter real personal data despite these warnings, you do so
          entirely at your own risk. The site operators accept no liability for any
          exposure, loss, or harm resulting from the misuse of this test environment.
        </p>
      </section>
    </>
  );
}


function TermsContent() {
  return (
    <>
      <section className="legal-section">
        <h3 className="legal-section__heading">Scope of use</h3>
        <p className="legal-section__body">
          Access to this site is restricted to authorized testers, QA engineers, and
          automated test pipelines. Use of this environment for any purpose other than
          software testing is not permitted.
        </p>
      </section>

      <section className="legal-section">
        <h3 className="legal-section__heading">Acceptable use</h3>
        <ul className="legal-list">
          <li>Run automated test scripts against the provided endpoints</li>
          <li>Register test accounts using synthetic, non-personal data</li>
          <li>Simulate order flows, payment flows, and account management</li>
          <li>Report bugs or unexpected behavior to the project maintainers</li>
        </ul>
      </section>

      <section className="legal-section">
        <h3 className="legal-section__heading">Prohibited use</h3>
        <ul className="legal-list legal-list--danger">
          <li>Entering real personal data of any kind</li>
          <li>Using real payment credentials or financial information</li>
          <li>Attempting to exploit, stress-test, or attack the infrastructure</li>
          <li>Sharing access credentials with unauthorized parties</li>
          <li>Using this environment as a substitute for a production system</li>
        </ul>
      </section>

      <section className="legal-section">
        <h3 className="legal-section__heading">No guarantees</h3>
        <p className="legal-section__body">
          This environment is provided as-is for testing purposes. Uptime, data
          persistence, and feature completeness are not guaranteed. The environment
          may be modified, reset, or taken offline at any time.
        </p>
      </section>

      <section className="legal-section">
        <h3 className="legal-section__heading">Accounts and credentials</h3>
        <p className="legal-section__body">
          Test accounts created on this site carry no rights, entitlements, or
          expectations of privacy. All accounts and associated data are the property
          of the test environment and may be deleted without notice.
        </p>
      </section>

      <section className="legal-section">
        <h3 className="legal-section__heading">Changes to these terms</h3>
        <p className="legal-section__body">
          These terms may be updated at any time to reflect changes in how the test
          environment is operated. Continued use of the site constitutes acceptance
          of the current terms.
        </p>
      </section>
    </>
  );
}