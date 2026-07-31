import '../styles/product-card-skeleton-style.css';

type ProductCardSkeletonProps = {
  count?: number;
};

export function ProductCardSkeleton() {
  return (
    <article className="product-card-skeleton" aria-hidden="true">
      <div className="product-card-skeleton__image" />

      <div className="product-card-skeleton__content">
        <div className="product-card-skeleton__line product-card-skeleton__line--brand" />
        <div className="product-card-skeleton__line product-card-skeleton__line--title" />
        <div className="product-card-skeleton__line product-card-skeleton__line--title-short" />

        <div className="product-card-skeleton__line product-card-skeleton__line--rating" />

        <div className="product-card-skeleton__line product-card-skeleton__line--price" />

        <div className="product-card-skeleton__actions">
          <div className="product-card-skeleton__quantity" />
          <div className="product-card-skeleton__button" />
        </div>
      </div>
    </article>
  );
}

export function ProductCardSkeletonGrid({
  count = 12,
}: ProductCardSkeletonProps) {
  const items = Array.from({ length: count }, (_, index) => index);

  return (
    <div className="products-container">
      {items.map((index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}