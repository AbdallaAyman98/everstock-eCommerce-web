import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Header } from '../components/Header';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { getMyOrdersApi, type MyOrder } from '../api/ordersApi';

import '../styles/orders-page-style.css';

const formatMoney = (amount?: number | null) =>
  `EGP ${(amount ?? 0).toFixed(2)}`;

const formatDateTime = (value?: string | null) => {
  if (!value) return '';
  return new Date(value).toLocaleString([], {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
};

const formatEnum = (value?: string | null) => {
  if (!value) return '';
  return value
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const getStatusClassName = (status?: string | null) =>
  `order-status order-status--${status?.toLowerCase() ?? 'unknown'}`;

const hasText = (value?: string | null) =>
  Boolean(value && value.trim().length > 0);

const getDeliveryFee = (deliveryMethod?: string | null): string => {
  switch (deliveryMethod) {
    case 'EXPRESS':
      return '45 EGP';
    case 'STANDARD':
      return '25 EGP';
    default:
      return '0 EGP';
  }
};

export function OrdersPage() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState<MyOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setIsLoading(true);
        setOrdersError(null);
        const result = await getMyOrdersApi();
        setOrders(result);
      } catch (error) {
        setOrdersError(
          error instanceof Error ? error.message : 'Failed to load orders',
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadOrders();
  }, []);

  return (
    <>
      <Header />

      <main className="orders-page">

        {/* ── Page header ── */}
        <section className="orders-page__header">
          <div className="orders-page__header-text">
            <h1>Your orders</h1>
            <p>Items, payment details, and delivery info for every order.</p>
          </div>

          {!isLoading && !ordersError && orders.length > 0 && (
            <span className="orders-page__header-badge">
              {orders.length} order{orders.length === 1 ? '' : 's'}
            </span>
          )}
        </section>

        {/* ── Loading ── */}
        {isLoading && (
          <section className="orders-state">
            <LoadingSpinner size="lg" />
            <p>Loading your orders…</p>
          </section>
        )}

        {/* ── Error ── */}
        {ordersError && (
          <section className="orders-state orders-state--error">
            <h2>Could not load orders</h2>
            <p>{ordersError}</p>
          </section>
        )}

        {/* ── Empty ── */}
        {!isLoading && !ordersError && orders.length === 0 && (
          <section className="orders-state">
            <h2>No orders yet</h2>
            <p>Your placed orders will appear here.</p>
            <button
              type="button"
              className="orders-empty-button"
              onClick={() => navigate('/')}
            >
              Browse products
            </button>
          </section>
        )}

        {/* ── Orders list ── */}
        {!isLoading && !ordersError && orders.length > 0 && (
          <section className="orders-list">
            {orders.map((order) => {
              const hasAddress =
                hasText(order.street) ||
                hasText(order.building) ||
                hasText(order.apartment) ||
                hasText(order.city);

              return (
                <article key={order.orderId} className="order-card">

                  {/* Header */}
                  <header className="order-card__header">
                    <div className="order-card__header-left">
                      <div className="order-card__number-pill">
                        <span>#{order.orderId}</span>
                      </div>

                      <div className="order-card__header-meta">
                        <h2>{formatEnum(order.orderStatus)}</h2>
                        <p>
                          {order.totalItems} item{order.totalItems === 1 ? '' : 's'}
                          {' · '}
                          {formatDateTime(order.createdAt)}
                        </p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      {order.orderStatus === 'PROCESSING' && (
                        <span className="status-loader" aria-hidden="true">
                          <span className="status-loader__bar" />
                        </span>
                      )}
                      <span className={getStatusClassName(order.orderStatus)}>
                        {formatEnum(order.orderStatus)}
                      </span>
                    </div>
                  </header>

                  <div className="order-card__divider" />

                  {/* Body */}
                  <div className="order-card__content">

                    {/* Items */}
                    <section className="order-section order-section--items">
                      <h3>Items</h3>
                      <div className="order-items">
                        {order.items.map((item, index) => (
                          <div
                            key={`${item.productName}-${index}`}
                            className="order-item"
                          >
                            <div>
                              <strong>{item.productName}</strong>
                              <span>
                                {formatMoney(item.unitPrice)} × {item.quantity}
                              </span>
                            </div>
                            <strong>{formatMoney(item.subtotal)}</strong>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Payment */}
                    <section className="order-section">
                      <h3>Payment</h3>

                      {/* Calculated breakdown */}
                      {(() => {
                        const itemsSubtotal = order.items.reduce(
                          (sum, item) => sum + (item.subtotal ?? 0),
                          0,
                        );
                        const deliveryFeeRaw =
                          order.deliveryMethod === 'EXPRESS'
                            ? 45
                            : order.deliveryMethod === 'STANDARD'
                              ? 25
                              : 0;
                        const discount = order.discountAmount ?? 0;
                        const calculatedTotal = itemsSubtotal + deliveryFeeRaw - discount;

                        return (
                          <>
                            <div className="order-info-row">
                              <span>Items subtotal</span>
                              <strong>{formatMoney(itemsSubtotal)}</strong>
                            </div>

                            {order.deliveryMethod && (
                              <div className="order-info-row">
                                <span>Delivery fee</span>
                                <strong>{getDeliveryFee(order.deliveryMethod)}</strong>
                              </div>
                            )}

                            {discount > 0 && (
                              <div className="order-info-row payment-row--discount">
                                <span>Discount</span>
                                <strong>−{formatMoney(discount)}</strong>
                              </div>
                            )}

                            <div className="order-info-row payment-row--total">
                              <span>Order total</span>
                              <strong>{formatMoney(calculatedTotal)}</strong>
                            </div>
                          </>
                        );
                      })()}

                      {/* Payment meta */}
                      {order.paymentStatus && (
                        <div className="order-info-row payment-row--meta">
                          <span>Payment status</span>
                          <strong>{formatEnum(order.paymentStatus)}</strong>
                        </div>
                      )}

                      {order.paidAt && (
                        <div className="order-info-row payment-row--meta">
                          <span>Paid at</span>
                          <strong>{formatDateTime(order.paidAt)}</strong>
                        </div>
                      )}

                      {order.transactionReference && (
                        <div className="order-info-row order-info-row--stack payment-row--meta">
                          <span>Transaction</span>
                          <strong>{order.transactionReference}</strong>
                        </div>
                      )}
                    </section>

                    {/* Delivery */}
                    <section className="order-section">
                      <h3>Delivery</h3>

                      {hasAddress && (
                        <p className="order-address">
                          {order.street ?? ''}
                          {order.building
                            ? `${order.street ? ', ' : ''}Building ${order.building}`
                            : ''}
                          {order.apartment ? `, Apt ${order.apartment}` : ''}
                          {order.city ? `, ${order.city}` : ''}
                        </p>
                      )}

                      {order.deliveryMethod && (
                        <div className="order-info-row">
                          <span>Method</span>
                          <strong>{formatEnum(order.deliveryMethod)}</strong>
                        </div>
                      )}

                      {order.estimatedDeliveryAt && (
                        <div className="order-info-row">
                          <span>Estimated</span>
                          <strong>{formatDateTime(order.estimatedDeliveryAt)}</strong>
                        </div>
                      )}

                      {order.deliveredAt && (
                        <div className="order-info-row">
                          <span>Delivered</span>
                          <strong>{formatDateTime(order.deliveredAt)}</strong>
                        </div>
                      )}
                    </section>
                  </div>

                  {/* Footer */}
                  <footer className="order-card__footer">
                    {order.promoCode && (
                      <div className="order-card__footer-item">
                        <span>Promo</span>
                        <strong>{order.promoCode}</strong>
                      </div>
                    )}

                    {order.discountAmount > 0 && (
                      <div className="order-card__footer-item">
                        <span>Discount</span>
                        <strong>−{formatMoney(order.discountAmount)}</strong>
                      </div>
                    )}

                    <div className="order-card__footer-item order-card__total">
                      <span>Total</span>
                      <strong>{formatMoney(order.totalAmount)}</strong>
                    </div>
                  </footer>

                </article>
              );
            })}
          </section>
        )}

      </main>
    </>
  );
}