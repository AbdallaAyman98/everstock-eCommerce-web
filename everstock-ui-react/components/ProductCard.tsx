import { useState } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';

import type { Product } from '../api/productApi';
import { useCart } from '../context/CartContext';
import { ProductPlaceholder } from './ProductPlaceHolder';

import '../styles/product-card-style.css';

type ProductCardProps = {
  product: Product;
};

const MIN_QUANTITY = 1;
const LOW_STOCK_THRESHOLD = 10;
const MAX_PURCHASE_QUANTITY = 10;

function getErrorMessage(
  error: unknown,
  fallbackMessage: string
): string {
  return (
    (error as any)?.response?.data?.message ??
    (error instanceof Error ? error.message : fallbackMessage)
  );
}

function getEffectiveMaxQuantity(stockQuantity: number): number {
  return Math.min(stockQuantity, MAX_PURCHASE_QUANTITY);
}

function getStockMessage(stockQuantity: number): string | null {
  if (stockQuantity <= 0) {
    return 'Out of stock';
  }

  if (stockQuantity < LOW_STOCK_THRESHOLD) {
    return `Only ${stockQuantity} left`;
  }

  return null;
}

function getQuantityLimitMessage(
  quantity: number,
  stockQuantity: number
): string | null {
  const effectiveMaxQuantity = getEffectiveMaxQuantity(stockQuantity);

  if (quantity >= effectiveMaxQuantity) {
    return effectiveMaxQuantity === stockQuantity
      ? `Maximum available quantity is ${stockQuantity}`
      : `Maximum quantity per item is ${MAX_PURCHASE_QUANTITY}`;
  }

  return null;
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedQuantity, setSelectedQuantity] = useState(MIN_QUANTITY);
  const [stockError, setStockError] = useState<string | null>(null);

  const {
    getCartItem,
    addItem,
    updateQuantity,
    removeItem,
    loadingProductId,
  } = useCart();

  const cartItem = getCartItem(product.id);

  const isInCart = Boolean(cartItem);
  const quantity = cartItem?.quantity ?? selectedQuantity;

  const stockQuantity = product.stockQuantity ?? 0;
  const effectiveMaxQuantity = getEffectiveMaxQuantity(stockQuantity);

  const isOutOfStock = stockQuantity <= 0;
  const isProductDisabled = product.available === false || isOutOfStock;
  const isCartLoading = loadingProductId === product.id;

  const hasReachedQuantityLimit = quantity >= effectiveMaxQuantity;
  const stockMessage = getStockMessage(stockQuantity);

  const showDiscount =
    product.compareAtPrice !== null &&
    product.compareAtPrice > product.price;

  const discountPercentage =
    showDiscount && product.compareAtPrice !== null
      ? Math.round(
          ((product.compareAtPrice - product.price) /
            product.compareAtPrice) *
            100
        )
      : 0;

  const getLimitMessage = () => {
    return effectiveMaxQuantity === stockQuantity
      ? `Maximum available quantity is ${stockQuantity}`
      : `Maximum quantity per order is ${MAX_PURCHASE_QUANTITY}`;
  };

  const updateQuantitySafely = async (nextQuantity: number) => {
    if (nextQuantity > effectiveMaxQuantity) {
      setStockError(getLimitMessage());
      return;
    }

    setStockError(
      getQuantityLimitMessage(nextQuantity, stockQuantity)
    );

    if (isInCart) {
      await updateQuantity(product.id, nextQuantity);
      return;
    }

    setSelectedQuantity(nextQuantity);
  };

  const handleIncrease = async () => {
    if (isProductDisabled || isCartLoading) return;

    try {
      await updateQuantitySafely(quantity + 1);
    } catch (error) {
      setStockError(getErrorMessage(error, 'Unable to update quantity'));
    }
  };

  const handleDecrease = async () => {
    if (isProductDisabled || isCartLoading) return;

    const nextQuantity = Math.max(quantity - 1, MIN_QUANTITY);

    try {
      await updateQuantitySafely(nextQuantity);
    } catch (error) {
      setStockError(getErrorMessage(error, 'Unable to update quantity'));
    }
  };

  const handleAddToCart = async () => {
    if (isProductDisabled || isCartLoading) return;

    if (selectedQuantity > effectiveMaxQuantity) {
      setStockError(getLimitMessage());
      return;
    }

    try {
      setStockError(
        getQuantityLimitMessage(selectedQuantity, stockQuantity)
      );

      await addItem(product, selectedQuantity);
    } catch (error) {
      setStockError(getErrorMessage(error, 'Unable to add item'));
    }
  };

  const handleRemove = async () => {
    if (isCartLoading) return;

    try {
      await removeItem(product.id);

      setSelectedQuantity(MIN_QUANTITY);
      setStockError(null);
    } catch (error) {
      setStockError(getErrorMessage(error, 'Unable to remove item'));
    }
  };

  return (
    <article
      className={`product-card ${
        isCartLoading ? 'product-card--loading' : ''
      } ${isProductDisabled ? 'product-card--unavailable' : ''}`}
    >
      {isCartLoading && (
        <div className="product-card__loading-overlay">
          <span className="product-card__spinner" />
        </div>
      )}

      <div className="product-card__image-wrapper">
        <ProductPlaceholder
          size={240}
          className="product-card__image"
        />

        {showDiscount && !isOutOfStock && (
          <span className="product-card__badge">
            {discountPercentage}% OFF
          </span>
        )}

        {isOutOfStock && (
          <span className="product-card__stock-badge">
            Out of stock
          </span>
        )}
      </div>

      <div className="product-card__content">
        <p className="product-card__brand">
          {product.brand ?? 'Generic Brand'}
        </p>

        <h3 className="product-card__name">
          {product.name}
        </h3>

        <div className="product-card__rating">
          ⭐ {product.rating.toFixed(1)}
          <span>({product.reviewCount})</span>
        </div>

        <div className="product-card__price">
          {showDiscount ? (
            <>
              <span className="product-card__old-price">
                EGP {product.compareAtPrice}
              </span>

              <span className="product-card__discount-price">
                EGP {product.price}
              </span>
            </>
          ) : (
            <span className="product-card__normal-price">
              EGP {product.price}
            </span>
          )}
        </div>

        {stockMessage && (
          <p
            className={`product-card__stock ${
              isOutOfStock
                ? 'product-card__stock--empty'
                : 'product-card__stock--low'
            }`}
          >
            {stockMessage}
          </p>
        )}

        <div className="product-card__cart-actions">
          <div className="product-card__quantity-control">
            <button
              type="button"
              className="product-card__quantity-button"
              onClick={handleDecrease}
              disabled={
                isProductDisabled ||
                isCartLoading ||
                quantity <= MIN_QUANTITY
              }
              aria-label="Decrease quantity"
            >
              <Minus size={16} />
            </button>

            <span className="product-card__quantity">
              {quantity}
              {!isOutOfStock && (
                <small className="product-card__quantity-limit">
                  / {effectiveMaxQuantity}
                </small>
              )}
            </span>

            <button
              type="button"
              className="product-card__quantity-button"
              onClick={handleIncrease}
              disabled={
                isProductDisabled ||
                isCartLoading ||
                hasReachedQuantityLimit
              }
              aria-label="Increase quantity"
            >
              <Plus size={16} />
            </button>
          </div>

          {!isInCart ? (
            <button
              type="button"
              className="product-card__add-button"
              onClick={handleAddToCart}
              disabled={isProductDisabled || isCartLoading}
            >
              {isOutOfStock ? 'Out of stock' : 'Add'}
            </button>
          ) : (
            <button
              type="button"
              className="product-card__delete-button"
              onClick={handleRemove}
              disabled={isCartLoading}
              aria-label="Remove from cart"
            >
              <Trash2 size={18} />
            </button>
          )}
        </div>

        {stockError && (
          <div className="product-card__stock-warning">
            {stockError}
          </div>
        )}
      </div>
    </article>
  );
}