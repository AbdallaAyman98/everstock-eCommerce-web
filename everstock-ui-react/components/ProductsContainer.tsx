import { ProductCard } from './ProductCard';
import type { Product } from '../api/productApi';

type ProductsContainerProps = {
  products: Product[];
};

export function ProductsContainer({
  products,
}: ProductsContainerProps) {
  const displayedProducts = products.slice(0, 20);

  if (displayedProducts.length === 0) {
    return (
      <div className="products-container">
        <p>No products found.</p>
      </div>
    );
  }

  return (
    <div className="products-container">
      {displayedProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}