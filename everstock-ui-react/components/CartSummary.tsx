import { formatCurrency } from '../utils/cartPricing';
import { PromoCodeForm } from './PromoCodeForm';
import type { AppliedPromo } from '../pages/CartPage';

type CartSummaryProps = {
  subtotal: number;
  totalSavings: number;
  promoDiscount: number;
  estimatedTotal: number;
  totalItems: number;
  isCheckingOut?: boolean;
  onCheckout?: () => void;
  onPromoApplied: (
    promo: AppliedPromo | null
  ) => void;
};

export function CartSummary({
  subtotal,
  totalSavings,
  promoDiscount,
  estimatedTotal,
  totalItems,
  isCheckingOut = false,
  onCheckout,
  onPromoApplied,
}: CartSummaryProps) {
  const isCheckoutDisabled =
    totalItems === 0 ||
    isCheckingOut ||
    !onCheckout;

  return (
    <aside
      className="cart-summary"
      aria-label="Order summary"
      data-testid="cart.summary.root"
    >
      <h2
        className="cart-summary__title"
        data-testid="cart.summary.title"
      >
        Order Summary
      </h2>

      <dl
        className="cart-summary__rows"
        data-testid="cart.summary.rows"
      >
        <div
          className="cart-summary__row"
          data-testid="cart.summary.items.row"
        >
          <dt data-testid="cart.summary.items.label">
            Items ({totalItems})
          </dt>
          <dd data-testid="cart.summary.items.value">
            {formatCurrency(subtotal)}
          </dd>
        </div>

        {totalSavings > 0 && (
          <div
            className="cart-summary__row cart-summary__row--savings"
            data-testid="cart.summary.savings.row"
          >
            <dt data-testid="cart.summary.savings.label">
              Total savings
            </dt>
            <dd data-testid="cart.summary.savings.value">
              −{formatCurrency(totalSavings)}
            </dd>
          </div>
        )}

        {promoDiscount > 0 && (
          <div
            className="cart-summary__row cart-summary__row--savings"
            data-testid="cart.summary.promo.row"
          >
            <dt data-testid="cart.summary.promo.label">
              Promo discount
            </dt>
            <dd data-testid="cart.summary.promo.value">
              −{formatCurrency(promoDiscount)}
            </dd>
          </div>
        )}
      </dl>

      <PromoCodeForm
        onPromoApplied={onPromoApplied}
      />

      <div
        className="cart-summary__divider"
        data-testid="cart.summary.divider"
      />

      <dl
        className="cart-summary__row cart-summary__row--total"
        data-testid="cart.summary.total.row"
      >
        <dt data-testid="cart.summary.total.label">
          Estimated total
        </dt>
        <dd data-testid="cart.summary.total.value">
          {formatCurrency(estimatedTotal)}
        </dd>
      </dl>

      <p
        className="cart-summary__note"
        data-testid="cart.summary.note"
      >
        Shipping and taxes calculated at
        checkout.
      </p>

      <button
        type="button"
        className="cart-summary__checkout"
        onClick={onCheckout}
        disabled={isCheckoutDisabled}
        data-testid="cart.summary.checkout"
      >
        {isCheckingOut
          ? 'Processing...'
          : 'Proceed to Checkout'}
      </button>
    </aside>
  );
}