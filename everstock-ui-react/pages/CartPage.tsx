import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Header } from '../components/Header';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CartItemRow } from '../components/CartItemRow';
import { CartSummary } from '../components/CartSummary';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { LoginModal } from '../components/LoginModal';
import { getCartTotals } from '../utils/cartPricing';
import {
  checkoutApi,
  type PromoCheckResponse,
} from '../api/checkoutApi';

import '../styles/cart-page-style.css';

export type AppliedPromo = {
  code: string;
  result: PromoCheckResponse;
};

export function CartPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const {
    cartItems,
    isCartLoading,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] =
    useState<string | null>(null);
  const [appliedPromo, setAppliedPromo] =
    useState<AppliedPromo | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [shouldCheckoutAfterLogin, setShouldCheckoutAfterLogin] =
    useState(false);

  const {
    subtotal,
    totalSavings,
    totalItems,
    estimatedTotal,
  } = getCartTotals(cartItems);

  const promoDiscount =
    appliedPromo?.result.eligible
      ? appliedPromo.result.rawDiscount > 0
        ? appliedPromo.result.rawDiscount
        : estimatedTotal *
          (appliedPromo.result.discountPercentage / 100)
      : 0;

  const finalTotal = Math.max(
    estimatedTotal - promoDiscount,
    0
  );

  const getErrorMessage = (
    error: unknown,
    fallbackMessage: string
  ) => {
    return error instanceof Error
      ? error.message
      : fallbackMessage;
  };

  const clearAppliedPromo = () => {
    setAppliedPromo(null);
  };

  const performCheckout = async () => {
    try {
      setIsCheckingOut(true);
      setCheckoutError(null);

      const result = await checkoutApi({
        promoCode: appliedPromo?.code,
      });

      navigate('/checkout', {
        state: {
          order: result.data,
          promoCode: appliedPromo?.code,
          promoDiscount,
        },
      });
    } catch (error) {
      setCheckoutError(
        getErrorMessage(error, 'Checkout failed')
      );
    } finally {
      setIsCheckingOut(false);
    }
  };

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      setCheckoutError(
        'Please sign in or create an account to checkout.'
      );
      setShouldCheckoutAfterLogin(true);
      setIsLoginModalOpen(true);
      return;
    }

    await performCheckout();
  };

  useEffect(() => {
    if (
      !isAuthenticated ||
      !shouldCheckoutAfterLogin ||
      isCartLoading ||
      cartItems.length === 0
    ) {
      return;
    }

    setShouldCheckoutAfterLogin(false);
    setIsLoginModalOpen(false);
    performCheckout();
  }, [
    isAuthenticated,
    shouldCheckoutAfterLogin,
    isCartLoading,
    cartItems.length,
  ]);

  const handleIncrement = async (productId: number) => {
    const item = cartItems.find(
      (cartItem) => cartItem.product.id === productId
    );

    if (!item) return;

    try {
      setCheckoutError(null);
      await updateQuantity(productId, item.quantity + 1);
      clearAppliedPromo();
    } catch (error) {
      setCheckoutError(
        getErrorMessage(error, 'Not enough stock available')
      );
    }
  };

  const handleDecrement = async (productId: number) => {
    const item = cartItems.find(
      (cartItem) => cartItem.product.id === productId
    );

    if (!item || item.quantity <= 1) return;

    try {
      setCheckoutError(null);
      await updateQuantity(productId, item.quantity - 1);
      clearAppliedPromo();
    } catch (error) {
      setCheckoutError(
        getErrorMessage(error, 'Failed to update cart item')
      );
    }
  };

  const handleRemove = async (productId: number) => {
    try {
      setCheckoutError(null);
      await removeItem(productId);
      clearAppliedPromo();
    } catch (error) {
      setCheckoutError(
        getErrorMessage(error, 'Failed to remove cart item')
      );
    }
  };

  const handleClearCart = async () => {
    try {
      setCheckoutError(null);
      await clearCart();
      clearAppliedPromo();
    } catch (error) {
      setCheckoutError(
        getErrorMessage(error, 'Failed to clear cart')
      );
    }
  };

  if (isCartLoading && cartItems.length === 0) {
    return (
      <>
        <Header />

        <main className="cart-page">
          <div className="cart-page__loading">
            <LoadingSpinner size="lg" />

            <p className="cart-page__loading-message">
              Loading your cart…
            </p>
          </div>
        </main>
      </>
    );
  }

  if (cartItems.length === 0) {
    return (
      <>
        <Header />

        <main className="cart-page">
          <div className="cart-empty">
            <div className="cart-empty__icon" aria-hidden="true">
              🛒
            </div>

            <h1 className="cart-empty__title">
              Your cart is empty
            </h1>

            <p className="cart-empty__copy">
              Looks like you haven’t added anything yet. Browse the catalog
              to find something you’ll love.
            </p>

            <a href="/" className="cart-empty__cta">
              Continue shopping
            </a>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="cart-page">
        <div className="cart-page__header">
          <h1>Your Cart</h1>

          <button
            type="button"
            onClick={handleClearCart}
            className="cart-page__clear"
            disabled={isCartLoading || isCheckingOut}
          >
            Clear Cart
          </button>
        </div>

        {checkoutError && (
          <p className="cart-page__error">
            {checkoutError}
          </p>
        )}

        <div
          className={`cart-page__layout ${
            isCartLoading
              ? 'cart-page__layout--loading'
              : ''
          }`}
        >
          <div className="cart-page__items">
            {cartItems.map((item) => (
              <CartItemRow
                key={item.product.id}
                item={item}
                onIncrement={handleIncrement}
                onDecrement={handleDecrement}
                onRemove={handleRemove}
              />
            ))}
          </div>

          <CartSummary
            subtotal={subtotal}
            totalSavings={totalSavings}
            promoDiscount={promoDiscount}
            estimatedTotal={finalTotal}
            totalItems={totalItems}
            isCheckingOut={isCheckingOut}
            onCheckout={handleCheckout}
            onPromoApplied={setAppliedPromo}
          />
        </div>
      </main>

      {isLoginModalOpen && (
        <LoginModal
          onClose={() => {
            setIsLoginModalOpen(false);
            setShouldCheckoutAfterLogin(false);
          }}
        />
      )}
    </>
  );
}