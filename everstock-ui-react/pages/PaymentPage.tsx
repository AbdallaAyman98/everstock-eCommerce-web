import { useState } from 'react';
import {
  useLocation,
  useNavigate,
} from 'react-router-dom';

import { Header } from '../components/Header';
import { OrderSuccessModal } from '../components/OrderSuccessModal';
import { useCart } from '../context/CartContext';
import {
  payApi,
  type PaymentResponse,
} from '../api/paymentApi';

import '../styles/payment-page-style.css';

type PaymentPageState = {
  orderId: number;
  paymentId: string;
  paymentMethod: 'CARD';
  totalAmount: number;
  estimatedDeliveryAt?: string;
};

type FailureModalState = {
  title: string;
  message: string;
};

export function PaymentPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const { clearCart } = useCart();

  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [isPaying, setIsPaying] = useState(false);
  const [successPayment, setSuccessPayment] =
    useState<PaymentResponse | null>(null);
  const [failureModal, setFailureModal] =
    useState<FailureModalState | null>(null);

  const payment =
    location.state as PaymentPageState | null;

  if (!payment) {
    return (
      <>
        <Header />

        <main className="payment-page">
          <div className="payment-empty">
            <h1>Payment not found</h1>
            <p>No payment information was provided.</p>

            <button
              type="button"
              onClick={() => navigate('/cart')}
              className="payment-button"
            >
              Back to Cart
            </button>
          </div>
        </main>
      </>
    );
  }

  const isPaymentFormValid =
    cardNumber.replace(/\s/g, '').length === 16 &&
    cardHolder.trim().length > 0 &&
    /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry.trim()) &&
    /^\d{3,4}$/.test(cvv.trim());

  const getPaymentErrorMessage = (error: unknown) => {
    if (error instanceof Error) {
      return error.message;
    }

    return 'Payment failed. Please check your card details and try again.';
  };

  const handlePayNow = async () => {
    if (!isPaymentFormValid || isPaying) {
      return;
    }

    try {
      setIsPaying(true);
      setFailureModal(null);

      const paidPayment = await payApi(payment.paymentId, {
        cardNumber: cardNumber.replace(/\s/g, ''),
        cardHolder: cardHolder.trim(),
        expiry: expiry.trim(),
        cvv: cvv.trim(),
      });

      await clearCart();

      setSuccessPayment(paidPayment);
    } catch (error) {
      setFailureModal({
        title: 'Payment Failed',
        message: getPaymentErrorMessage(error),
      });
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <>
      <Header />

      <main className="payment-page">
        <section className="payment-card">
          <div className="payment-card__header">
            <span className="payment-card__badge">
              Secure Payment
            </span>

            <h1>Complete Payment</h1>

            <p>
              Review your payment details before continuing.
            </p>
          </div>

          <div className="payment-summary">
            <div className="payment-row">
              <span>Order ID</span>
              <strong>#{payment.orderId}</strong>
            </div>

            <div className="payment-row">
              <span>Payment ID</span>
              <strong className="payment-id">
                {payment.paymentId}
              </strong>
            </div>

            <div className="payment-row">
              <span>Payment Method</span>
              <strong>{payment.paymentMethod}</strong>
            </div>

            <div className="payment-row payment-row--total">
              <span>Total Amount</span>
              <strong>
                EGP {payment.totalAmount.toFixed(2)}
              </strong>
            </div>
          </div>

          <div className="payment-card__mock">
            <h2>Demo Card Payment</h2>

            <div className="payment-input-group">
              <label>Cardholder Name</label>
              <input
                type="text"
                value={cardHolder}
                onChange={(event) =>
                  setCardHolder(event.target.value)
                }
                placeholder="Abdallah Ayman"
              />
            </div>

            <div className="payment-input-group">
              <label>Card Number</label>
              <input
                type="text"
                value={cardNumber}
                onChange={(event) =>
                  setCardNumber(event.target.value)
                }
                placeholder="4242424242424242"
                maxLength={19}
              />
            </div>

            <div className="payment-grid">
              <div className="payment-input-group">
                <label>Expiry</label>
                <input
                  type="text"
                  value={expiry}
                  onChange={(event) =>
                    setExpiry(event.target.value)
                  }
                  placeholder="12/29"
                  maxLength={5}
                />
              </div>

              <div className="payment-input-group">
                <label>CVV</label>
                <input
                  type="password"
                  value={cvv}
                  onChange={(event) =>
                    setCvv(event.target.value)
                  }
                  placeholder="123"
                  maxLength={4}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePayNow}
            className="payment-button payment-button--primary"
            disabled={isPaying || !isPaymentFormValid}
          >
            {isPaying
              ? 'Processing payment...'
              : `Pay EGP ${payment.totalAmount.toFixed(2)}`}
          </button>
        </section>
      </main>

      {successPayment && (
        <OrderSuccessModal
          paymentMethod="CARD"
          orderId={successPayment.orderId}
          estimatedDeliveryAt={payment.estimatedDeliveryAt}
          onViewOrders={() => navigate('/orders')}
          onContinueShopping={() => navigate('/')}
          onClose={() => navigate('/orders')}
        />
      )}

      {failureModal && (
        <div className="payment-modal-backdrop">
          <div className="payment-modal payment-modal--failure">
            <div className="payment-modal__icon">!</div>

            <h2>{failureModal.title}</h2>
            <p>{failureModal.message}</p>

            <button
              type="button"
              className="payment-button payment-button--primary"
              onClick={() => setFailureModal(null)}
            >
              Try Again
            </button>
          </div>
        </div>
      )}
    </>
  );
}