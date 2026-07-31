import { useEffect, useRef } from 'react';

import '../styles/order-success-modal-style.css';


type OrderSuccessModalProps = {
  paymentMethod: 'CARD' | 'CASH_ON_DELIVERY';
  orderId?: number;
  estimatedDeliveryAt?: string;
  onViewOrders: () => void;
  onContinueShopping: () => void;
  onClose?: () => void;
};

export function OrderSuccessModal({
  paymentMethod,
  orderId,
  estimatedDeliveryAt,
  onViewOrders,
  onContinueShopping,
  onClose,
}: OrderSuccessModalProps) {
  const primaryButtonRef =
    useRef<HTMLButtonElement | null>(null);

  const isCardPayment = paymentMethod === 'CARD';

  useEffect(() => {
    primaryButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="order-success-modal__backdrop"
      onClick={onClose}
      role="presentation"
    >
      <section
        className="order-success-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-success-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="order-success-modal__burst">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="order-success-modal__icon">
          <svg
            viewBox="0 0 52 52"
            aria-hidden="true"
          >
            <circle
              className="order-success-modal__circle"
              cx="26"
              cy="26"
              r="24"
            />
            <path
              className="order-success-modal__check"
              d="M15 27.5L22.5 35L38 18"
            />
          </svg>
        </div>

        <h2 id="order-success-title">
          Order Placed Successfully!
        </h2>

        <p>
          {isCardPayment
            ? 'Your payment was processed successfully and your order is now being prepared. You can track its status from your orders page.'
            : 'Your order has been received and is now being prepared. You can track its status from your orders page.'}
        </p>

        {(orderId || estimatedDeliveryAt) && (
          <div className="order-success-modal__details">
            {orderId && (
              <div>
                <span>Order ID</span>
                <strong>#{orderId}</strong>
              </div>
            )}

            {estimatedDeliveryAt && (
              <div>
                <span>Estimated Delivery</span>
                <strong>
                  {new Date(
                    estimatedDeliveryAt
                  ).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </strong>
              </div>
            )}
          </div>
        )}

        <div className="order-success-modal__actions">
          <button
            ref={primaryButtonRef}
            type="button"
            className="order-success-modal__button order-success-modal__button--primary"
            onClick={onViewOrders}
          >
            View My Orders
          </button>

          <button
            type="button"
            className="order-success-modal__button order-success-modal__button--secondary"
            onClick={onContinueShopping}
          >
            Continue Shopping
          </button>
        </div>
      </section>
    </div>
  );
}