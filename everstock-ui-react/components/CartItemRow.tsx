import { type CartItem } from '../api/cartApi';

import {
  formatCurrency,
  getDiscountPercent,
  getItemSavings,
  getItemSubtotal,
  isDiscounted,
} from '../utils/cartPricing';

type CartItemRowProps = {
  item: CartItem;
  onIncrement: (productId: number) => void;
  onDecrement: (productId: number) => void;
  onRemove: (productId: number) => void;
};

export function CartItemRow({
  item,
  onIncrement,
  onDecrement,
  onRemove,
}: CartItemRowProps) {
  const { product, quantity } = item;
  const discounted = isDiscounted(product);
  const discountPercent = getDiscountPercent(product);
  const savings = getItemSavings(item);
  const subtotal = getItemSubtotal(item);

  return (
    <article
      className="cart-item"
      data-testid="cart.item.root"
      data-product-id={product.id}
    >
      <div
        className="cart-item__image"
        data-testid="cart.item.image.wrapper"
      >
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            data-testid="cart.item.image"
          />
        ) : (
          <div
            className="cart-item__image-placeholder"
            aria-hidden="true"
            data-testid="cart.item.image.placeholder"
          >
            {product.name.charAt(0)}
          </div>
        )}
      </div>

      <div
        className="cart-item__details"
        data-testid="cart.item.details"
      >
        <div
          className="cart-item__heading"
          data-testid="cart.item.heading"
        >
          <h3
            className="cart-item__name"
            data-testid="cart.item.name"
          >
            {product.name}
          </h3>

          {!product.available && (
            <span
              className="cart-item__stock-badge cart-item__stock-badge--out"
              data-testid="cart.item.stock.out"
            >
              Out of stock
            </span>
          )}
        </div>

        {product.brand && (
          <p
            className="cart-item__brand"
            data-testid="cart.item.brand"
          >
            {product.brand}
          </p>
        )}

        <div
          className="cart-item__pricing"
          data-testid="cart.item.pricing"
        >
          <span
            className="cart-item__price"
            data-testid="cart.item.price.current"
          >
            {formatCurrency(product.price)}
          </span>

          {discounted && (
            <>
              <span
                className="cart-item__compare-price"
                data-testid="cart.item.price.compare"
              >
                {formatCurrency(product.compareAtPrice as number)}
              </span>

              <span
                className="cart-item__discount-badge"
                data-testid="cart.item.discount.badge"
              >
                {discountPercent}% OFF
              </span>
            </>
          )}
        </div>

        {discounted && (
          <p
            className="cart-item__savings"
            data-testid="cart.item.savings"
          >
            You save {formatCurrency(savings)}
          </p>
        )}

        <div
          className="cart-item__footer"
          data-testid="cart.item.footer"
        >
          <div
            className="cart-item__quantity"
            role="group"
            aria-label={`Quantity for ${product.name}`}
            data-testid="cart.item.quantity"
          >
            <button
              type="button"
              className="cart-item__qty-button"
              onClick={() => onDecrement(product.id)}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              data-testid="cart.item.quantity.decrease"
            >
              −
            </button>

            <span
              className="cart-item__qty-value"
              aria-live="polite"
              data-testid="cart.item.quantity.value"
            >
              {quantity}
            </span>

            <button
              type="button"
              className="cart-item__qty-button"
              onClick={() => onIncrement(product.id)}
              disabled={!product.available}
              aria-label="Increase quantity"
              data-testid="cart.item.quantity.increase"
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="cart-item__remove"
            onClick={() => onRemove(product.id)}
            data-testid="cart.item.remove"
          >
            Remove
          </button>
        </div>
      </div>

      <div
        className="cart-item__subtotal"
        data-testid="cart.item.subtotal"
      >
        <span
          className="cart-item__subtotal-label"
          data-testid="cart.item.subtotal.label"
        >
          Subtotal
        </span>

        <span
          className="cart-item__subtotal-value"
          data-testid="cart.item.subtotal.value"
        >
          {formatCurrency(subtotal)}
        </span>
      </div>
    </article>
  );
}