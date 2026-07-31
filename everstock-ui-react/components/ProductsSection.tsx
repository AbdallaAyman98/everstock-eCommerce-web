import { useEffect, useState } from 'react';
import { ProductsFilter } from './ProductsFilter';
import { ProductsContainer } from './ProductsContainer';
import { ProductsPagination } from './ProductsPagination';
import { LoadingSpinner } from './LoadingSpinner';
import { ProductCardSkeletonGrid } from './ProductCardSkeleton';
import {
  getProductsApi,
  type Product,
  type ProductFilters,
} from '../api/productApi';
import '../styles/products-section-style.css';

const PAGE_SIZE = 12;

export const DEFAULT_FILTERS: ProductFilters = {
  categoryIds: [],
  minPrice: 0,
  maxPrice: 800,
  rating: null,
  discountedOnly: false,
};

const FALLBACK_MESSAGES = ['Fetching products…'];

const GENERIC_MESSAGES = [
  'Lining up the products…',
  'Checking what’s in stock…',
  'Tidying up the catalog…',
  'Polishing the listings…',
];

function buildLoadingMessages(
  filters: ProductFilters | null | undefined,
  previousTotalItems: number
): string[] {
  try {
    const source = filters ?? DEFAULT_FILTERS;

    const categoryIds = Array.isArray(source.categoryIds)
      ? source.categoryIds
      : [];

    const rating =
      typeof source.rating === 'number' && !Number.isNaN(source.rating)
        ? source.rating
        : null;

    const discountedOnly = Boolean(source.discountedOnly);

    const minPrice =
      typeof source.minPrice === 'number' && !Number.isNaN(source.minPrice)
        ? source.minPrice
        : DEFAULT_FILTERS.minPrice;

    const maxPrice =
      typeof source.maxPrice === 'number' && !Number.isNaN(source.maxPrice)
        ? source.maxPrice
        : DEFAULT_FILTERS.maxPrice;

    const messages: string[] = ['Fetching products…'];

    if (Number.isFinite(previousTotalItems) && previousTotalItems > 0) {
      messages.push(
        `Sifting through ${previousTotalItems.toLocaleString()} products…`
      );
    }

    if (categoryIds.length === 1) {
      messages.push('Checking that category…');
    } else if (categoryIds.length > 1) {
      messages.push(`Checking ${categoryIds.length} categories…`);
    }

    if (discountedOnly) {
      messages.push('Hunting for discounts…');
    }

    if (rating !== null) {
      messages.push(`Looking for ${rating}★ and up…`);
    }

    const minChanged = minPrice > DEFAULT_FILTERS.minPrice;
    const maxChanged = maxPrice < DEFAULT_FILTERS.maxPrice;

    if (minChanged && maxChanged) {
      messages.push(`Narrowing to EGP ${minPrice}–EGP ${maxPrice}…`);
    } else if (minChanged) {
      messages.push(`Finding products over EGP ${minPrice}…`);
    } else if (maxChanged) {
      messages.push(`Finding products under EGP ${maxPrice}…`);
    }

    const hasActiveFilters =
      categoryIds.length > 0 ||
      discountedOnly ||
      rating !== null ||
      minChanged ||
      maxChanged;

    if (!hasActiveFilters) {
      messages.push(...GENERIC_MESSAGES);
    } else {
      messages.push('Almost there…');
    }

    return messages.length > 0 ? messages : FALLBACK_MESSAGES;
  } catch {
    return FALLBACK_MESSAGES;
  }
}

export function ProductsSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [draftFilters, setDraftFilters] =
    useState<ProductFilters>(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] =
    useState<ProductFilters>(DEFAULT_FILTERS);

  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  const [isProductsLoading, setIsProductsLoading] = useState(false);
  const [productsError, setProductsError] = useState<string | null>(null);

  const [loadingMessages, setLoadingMessages] =
    useState<string[]>(FALLBACK_MESSAGES);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);

  // True only for the very first fetch (nothing rendered yet) — this is
  // when we show full skeleton cards instead of dimming/overlaying,
  // since there's nothing underneath to dim.
  const isInitialLoad = isProductsLoading && products.length === 0;

  const fetchProducts = async (
    page: number,
    filters: ProductFilters
  ) => {
    try {
      setLoadingMessages(buildLoadingMessages(filters, totalItems));
      setLoadingMessageIndex(0);
      setIsProductsLoading(true);
      setProductsError(null);

      const delay = Math.random() * 2000 + 1000;

      await new Promise((resolve) => setTimeout(resolve, delay));

      const response = await getProductsApi({
        page,
        size: PAGE_SIZE,
        filters,
      });

      setProducts(response.data.items);
      setCurrentPage(response.data.page);
      setTotalPages(response.data.totalPages);
      setTotalItems(response.data.totalItems);
    } catch {
      setProductsError('Failed to load products');
      setProducts([]);
      setTotalPages(0);
      setTotalItems(0);
    } finally {
      setIsProductsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(0, DEFAULT_FILTERS);
  }, []);

  useEffect(() => {
    if (!isProductsLoading) return;

    const interval = setInterval(() => {
      setLoadingMessageIndex(
        (current) => (current + 1) % loadingMessages.length
      );
    }, 1100);

    return () => clearInterval(interval);
  }, [isProductsLoading, loadingMessages.length]);

  const handleApplyFilters = () => {
    setAppliedFilters(draftFilters);
    fetchProducts(0, draftFilters);
  };

  const handleClearFilters = () => {
    setDraftFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    fetchProducts(0, DEFAULT_FILTERS);
  };

  const handlePageChange = (page: number) => {
    if (page === currentPage) return;

    fetchProducts(page, appliedFilters);
  };

  return (
    <section className="products-section">
      <div className="products-section__content">
        <ProductsFilter
          filters={draftFilters}
          onFiltersChange={setDraftFilters}
          onApplyFilters={handleApplyFilters}
          onClearFilters={handleClearFilters}
        />

        <div className="products-section__main">
          <div className="products-section__header">
            <h2>Products</h2>

            <span className="products-section__count">
              {totalItems} {totalItems === 1 ? 'product' : 'products'} found
            </span>
          </div>

          <div className="products-section__results">
            {productsError ? (
              <div className="products-section__error-state">
                <div className="products-section__error-card">
                  <span className="products-section__error-icon">!</span>

                  <h3>Unable to Load Products</h3>

                  <p>
                    We’re having trouble loading the products right now.
                    This may be temporary, so please try again in a moment.
                  </p>

                  <button
                    type="button"
                    className="products-section__error-action"
                    onClick={() => fetchProducts(currentPage, appliedFilters)}
                  >
                    Try Again
                  </button>
                </div>
              </div>
            ) : isInitialLoad ? (
              <div className="products-section__grid-wrapper">
                <ProductCardSkeletonGrid count={PAGE_SIZE} />
              </div>
            ) : (
              <>
                <div className="products-section__grid-wrapper">
                  {isProductsLoading && (
                    <div className="products-section__loading-overlay">
                      <LoadingSpinner />

                      <p className="products-section__loading-message">
                        {loadingMessages[loadingMessageIndex]}
                      </p>
                    </div>
                  )}

                  <div
                    className="products-section__grid"
                    aria-hidden={isProductsLoading}
                  >
                    <ProductsContainer products={products} />
                  </div>
                </div>

                <ProductsPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}