import {
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { checkPromoCodeApi } from '../api/checkoutApi';
import type { AppliedPromo } from '../pages/CartPage';

type PromoStatus = 'idle' | 'loading' | 'success' | 'error';

type PromoCodeFormProps = {
  onPromoApplied: (promo: AppliedPromo | null) => void;
};

export function PromoCodeForm({
  onPromoApplied,
}: PromoCodeFormProps) {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<PromoStatus>('idle');
  const [message, setMessage] = useState<string | null>(null);

  const resetPromo = () => {
    setStatus('idle');
    setMessage(null);
    onPromoApplied(null);
  };

  const handleCodeChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setCode(event.target.value);

    if (status !== 'idle') {
      resetPromo();
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const trimmedCode = code.trim().toUpperCase();

    if (!trimmedCode) return;

    setStatus('loading');
    setMessage(null);
    onPromoApplied(null);

    try {
      const promo = await checkPromoCodeApi(trimmedCode);

      if (!promo.eligible) {
        setStatus('error');
        setMessage(promo.message);
        onPromoApplied(null);
        return;
      }

      setStatus('success');
      setMessage(promo.message);
      onPromoApplied({
        code: trimmedCode,
        result: promo,
      });
    } catch (error) {
      setStatus('error');
      setMessage(
        error instanceof Error
          ? error.message
          : 'Failed to validate promo code'
      );
      onPromoApplied(null);
    }
  };

  const isLoading = status === 'loading';
  const canSubmit = code.trim().length > 0 && !isLoading;

  return (
    <form className="promo-code" onSubmit={handleSubmit}>
      <label
        htmlFor="promo-code-input"
        className="promo-code__label"
      >
        Promo code
      </label>

      <div className="promo-code__row">
        <input
          id="promo-code-input"
          type="text"
          className="promo-code__input"
          placeholder="Enter code"
          value={code}
          onChange={handleCodeChange}
          disabled={isLoading}
        />

        <button
          type="submit"
          className="promo-code__apply"
          disabled={!canSubmit}
        >
          {isLoading ? 'Applying...' : 'Apply'}
        </button>
      </div>

      {message && (
        <p
          className={`promo-code__message ${
            status === 'success'
              ? 'promo-code__message--success'
              : 'promo-code__message--error'
          }`}
          role={status === 'success' ? 'status' : 'alert'}
        >
          {message}
        </p>
      )}
    </form>
  );
}