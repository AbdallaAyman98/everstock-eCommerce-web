import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { Header } from '../components/Header';
import {OrderSuccessModal} from '../components/OrderSuccessModal';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useCart } from '../context/CartContext';
import {
  checkoutDetailsApi,
  type DeliveryMethod,
  type OrderResponse,
  type PaymentMethod,
} from '../api/checkoutApi';

import '../styles/checkout-page-style.css';

type CheckoutLocationState = {
  order?: OrderResponse;
  promoCode?: string;
  promoDiscount?: number;
};

type CheckoutFormState = {
  street: string;
  building: string;
  apartment: string;
  city: string;
  notes: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
};

const INITIAL_FORM_STATE: CheckoutFormState = {
  street: '',
  building: '',
  apartment: '',
  city: '',
  notes: '',
  deliveryMethod: 'STANDARD',
  paymentMethod: 'CARD',
};

const DELIVERY_FEES: Record<DeliveryMethod, number> = {
  STANDARD: 25,
  EXPRESS: 45,
};

export function CheckOutPage() {
  const [completedOrder, setCompletedOrder] =
  useState<any>(null);

const [showSuccessModal, setShowSuccessModal] =
  useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const { cartItems, isCartLoading, clearCart } = useCart();

  const checkoutState =
    location.state as CheckoutLocationState | null;

  const createdOrder = checkoutState?.order;
  const promoCode = checkoutState?.promoCode;
  const promoDiscount = checkoutState?.promoDiscount ?? 0;

  const hasPromoApplied =
    Boolean(promoCode) && promoDiscount > 0;

  const [form, setForm] =
    useState<CheckoutFormState>(INITIAL_FORM_STATE);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] =
    useState<string | null>(null);

  const deliveryFee = DELIVERY_FEES[form.deliveryMethod];

  const orderItems =
    createdOrder?.items.map((item) => ({
      id: item.productId,
      name: item.productName,
      quantity: item.quantity,
      subtotal: item.subtotal,
    })) ??
    cartItems.map((item) => ({
      id: item.product.id,
      name: item.product.name,
      quantity: item.quantity,
      subtotal: item.subTotal,
    }));

  const subtotal = orderItems.reduce(
    (total, item) => total + item.subtotal,
    0
  );

  const orderTotalBeforeDelivery =
    createdOrder?.totalAmount ?? subtotal;

  const totalItems = orderItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const finalTotal = useMemo(() => {
    return Math.max(orderTotalBeforeDelivery + deliveryFee, 0);
  }, [orderTotalBeforeDelivery, deliveryFee]);

  const isAddressValid =
    form.street.trim().length > 0 &&
    form.building.trim().length > 0 &&
    form.city.trim().length > 0;

  const canSubmit =
    !isSubmitting &&
    !isCartLoading &&
    orderItems.length > 0 &&
    isAddressValid;

  const updateField = <K extends keyof CheckoutFormState>(
    key: K,
    value: CheckoutFormState[K]
  ) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const getErrorMessage = (
    error: unknown,
    fallbackMessage: string
  ) => {
    return error instanceof Error
      ? error.message
      : fallbackMessage;
  };

 const handleSubmit = async (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  if (!canSubmit) {
    return;
  }

  try {
    setIsSubmitting(true);
    setCheckoutError(null);

    const response = await checkoutDetailsApi({
      deliveryAddress: {
        street: form.street.trim(),
        building: form.building.trim(),
        apartment: form.apartment.trim() || undefined,
        city: form.city.trim(),
        notes: form.notes.trim() || undefined,
      },
      deliveryMethod: form.deliveryMethod,
      paymentMethod: form.paymentMethod,
    });

    const checkoutDetails = response.data;

    if (checkoutDetails.paymentMethod === 'CARD') {
      navigate('/payment', {
        state: checkoutDetails,
      });

      return;
    }

    await clearCart();

    setCompletedOrder(checkoutDetails);
    setShowSuccessModal(true);
  } catch (error) {
    setCheckoutError(
      getErrorMessage(error, 'Checkout details failed')
    );
  } finally {
    setIsSubmitting(false);
  }
};

  if (orderItems.length === 0) {
    return (
      <>
        <Header />

        <main className="checkout-page">
          <section className="checkout-empty">
            <h1>No checkout order found</h1>
            <p>Please return to your cart and start checkout again.</p>

            <button
              type="button"
              className="checkout-empty__button"
              onClick={() => navigate('/cart')}
            >
              Back to cart
            </button>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="checkout-page">
        <div className="checkout-page__header">
          <span className="checkout-page__eyebrow">
            Secure checkout
          </span>

          <h1>Complete your order</h1>

          <p>
            Your cart checkout is ready. Add your delivery details,
            choose a delivery speed, then select your payment method.
          </p>
        </div>

        {checkoutError && (
          <p className="checkout-page__error">
            {checkoutError}
          </p>
        )}

        <form
          className="checkout-page__layout"
          onSubmit={handleSubmit}
        >
          <section className="checkout-panel">
            <div className="checkout-section">
              <div className="checkout-section__header">
                <span className="checkout-section__step">1</span>

                <div>
                  <h2>Delivery Address</h2>
                  <p>Where should we deliver your groceries?</p>
                </div>
              </div>

              <div className="checkout-form-grid">
                <label className="checkout-field checkout-field--full">
                  <span>Street *</span>
                  <input
                    type="text"
                    value={form.street}
                    onChange={(event) =>
                      updateField('street', event.target.value)
                    }
                    placeholder="Example: 12 Nile Street"
                    required
                  />
                </label>

                <label className="checkout-field">
                  <span>Building *</span>
                  <input
                    type="text"
                    value={form.building}
                    onChange={(event) =>
                      updateField('building', event.target.value)
                    }
                    placeholder="Building 5"
                    required
                  />
                </label>

                <label className="checkout-field">
                  <span>Apartment</span>
                  <input
                    type="text"
                    value={form.apartment}
                    onChange={(event) =>
                      updateField('apartment', event.target.value)
                    }
                    placeholder="Apartment 21"
                  />
                </label>

                <label className="checkout-field checkout-field--full">
                  <span>City *</span>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(event) =>
                      updateField('city', event.target.value)
                    }
                    placeholder="Cairo"
                    required
                  />
                </label>

                <label className="checkout-field checkout-field--full">
                  <span>Delivery Notes</span>
                  <textarea
                    value={form.notes}
                    onChange={(event) =>
                      updateField('notes', event.target.value)
                    }
                    placeholder="Example: Call me when you arrive."
                    rows={3}
                  />
                </label>
              </div>
            </div>

            <div className="checkout-section">
              <div className="checkout-section__header">
                <span className="checkout-section__step">2</span>

                <div>
                  <h2>Delivery Method</h2>
                  <p>Choose your preferred delivery speed.</p>
                </div>
              </div>

              <div className="checkout-options">
                <label className="checkout-option">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={form.deliveryMethod === 'STANDARD'}
                    onChange={() =>
                      updateField('deliveryMethod', 'STANDARD')
                    }
                  />

                  <span>
                    <strong>Standard Delivery</strong>
                    <small>30–45 minutes · EGP 25</small>
                  </span>
                </label>

                <label className="checkout-option">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={form.deliveryMethod === 'EXPRESS'}
                    onChange={() =>
                      updateField('deliveryMethod', 'EXPRESS')
                    }
                  />

                  <span>
                    <strong>Express Delivery</strong>
                    <small>10 - 15 minutes · EGP 45</small>
                  </span>
                </label>
              </div>
            </div>

            <div className="checkout-section">
              <div className="checkout-section__header">
                <span className="checkout-section__step">3</span>

                <div>
                  <h2>Payment Method</h2>
                  <p>Select how you want to pay.</p>
                </div>
              </div>

              <div className="checkout-options">
                <label className="checkout-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={form.paymentMethod === 'CARD'}
                    onChange={() =>
                      updateField('paymentMethod', 'CARD')
                    }
                  />

                  <span>
                    <strong>Card Payment</strong>
                    <small>Pay securely on the next page.</small>
                  </span>
                </label>

                <label className="checkout-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={
                      form.paymentMethod === 'CASH_ON_DELIVERY'
                    }
                    onChange={() =>
                      updateField(
                        'paymentMethod',
                        'CASH_ON_DELIVERY'
                      )
                    }
                  />

                  <span>
                    <strong>Cash on Delivery</strong>
                    <small>Pay when your order arrives.</small>
                  </span>
                </label>
              </div>
            </div>
          </section>

          <aside className="checkout-summary">
            <h2>Order Summary</h2>

            {createdOrder && (
              <p className="checkout-summary__order-id">
                Order #{createdOrder.orderId}
              </p>
            )}

            {hasPromoApplied && (
              <div className="checkout-summary__promo">
                <div className="checkout-summary__promo-header">
                  <span>Promo Applied</span>
                  <strong>{promoCode}</strong>
                </div>

                <div className="checkout-summary__promo-discount">
                  <span>Discount</span>
                  <strong>
                    - EGP {promoDiscount.toFixed(2)}
                  </strong>
                </div>
              </div>
            )}

            <div className="checkout-summary__items">
              {orderItems.map((item) => (
                <div
                  key={item.id}
                  className="checkout-summary__item"
                >
                  <span>
                    {item.name}
                    <small>× {item.quantity}</small>
                  </span>

                  <strong>
                    EGP {item.subtotal.toFixed(2)}
                  </strong>
                </div>
              ))}
            </div>

            <div className="checkout-summary__totals">
              <div>
                <span>Items</span>
                <strong>{totalItems}</strong>
              </div>

              <div>
                <span>Subtotal</span>
                <strong>EGP {subtotal.toFixed(2)}</strong>
              </div>

              {hasPromoApplied && (
                <div>
                  <span>{promoCode} Discount</span>
                  <strong>
                    - EGP {promoDiscount.toFixed(2)}
                  </strong>
                </div>
              )}

              <div>
                <span>Cart Total</span>
                <strong>
                  EGP {orderTotalBeforeDelivery.toFixed(2)}
                </strong>
              </div>

              <div>
                <span>Delivery</span>
                <strong>EGP {deliveryFee.toFixed(2)}</strong>
              </div>

              <div className="checkout-summary__total">
                <span>Total</span>
                <strong>EGP {finalTotal.toFixed(2)}</strong>
              </div>
            </div>
            {showSuccessModal && completedOrder && (
  <OrderSuccessModal
    paymentMethod="CASH_ON_DELIVERY"
    orderId={completedOrder.orderId}
    estimatedDeliveryAt={completedOrder.estimatedDeliveryAt}
    onViewOrders={() => navigate('/orders')}
    onContinueShopping={() => navigate('/')}
    onClose={() => setShowSuccessModal(false)}
  />
)}

            <button
              type="submit"
              className="checkout-summary__button"
              disabled={!canSubmit}
            >
              {isSubmitting
                ? 'Saving details...'
                : form.paymentMethod === 'CARD'
                  ? 'Continue to Payment'
                  : 'Place Cash Order'}
            </button>
          </aside>
        </form>
      </main>
    </>
  );
}