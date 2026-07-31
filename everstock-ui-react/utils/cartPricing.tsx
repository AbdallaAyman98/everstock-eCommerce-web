import type { CartItem } from '../api/cartApi';
import type { Product } from '../api/productApi';

export function isDiscounted(product: Product): boolean {
  return (
    product.compareAtPrice != null && product.compareAtPrice > product.price
  );
}

export function getDiscountPercent(product: Product): number | null {
  if (!isDiscounted(product)) return null;

  const { price, compareAtPrice } = product;
  return Math.round(
    ((compareAtPrice as number) - price) / (compareAtPrice as number) * 100
  );
}

export function getItemSubtotal(item: CartItem): number {
  return item.product.price * item.quantity;
}

export function getItemSavings(item: CartItem): number {
  if (!isDiscounted(item.product)) return 0;
  return (
    ((item.product.compareAtPrice as number) - item.product.price) *
    item.quantity
  );
}

export type CartTotals = {
  subtotal: number;
  totalSavings: number;
  totalItems: number;
  estimatedTotal: number;
};

export function getCartTotals(cartItems: CartItem[]): CartTotals {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + getItemSubtotal(item),
    0
  );
  const totalSavings = cartItems.reduce(
    (sum, item) => sum + getItemSavings(item),
    0
  );
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return {
    subtotal,
    totalSavings,
    totalItems,
    // No tax/shipping logic yet — mirrors subtotal until checkout owns that.
    estimatedTotal: subtotal,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-EG', {
    style: 'currency',
    currency: 'EGP',
    maximumFractionDigits: 2,
  }).format(value);
}