import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import categories from '../constants/categories';
import type { ProductFilters } from '../api/productApi';

type ProductsFilterProps = {
  filters: ProductFilters;
  onFiltersChange: React.Dispatch<
    React.SetStateAction<ProductFilters>
  >;
  onApplyFilters: () => void;
  onClearFilters: () => void;
};

const ratings = [5, 4, 3, 2, 1];
const MAX_PRICE = 800;

const formatEGP = (value: number) =>
  new Intl.NumberFormat('en-EG', {
    style: 'currency',
    currency: 'EGP',
    maximumFractionDigits: 0,
  }).format(value);

function normalizeValue(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, '-');
}

export function ProductsFilter({
  filters,
  onFiltersChange,
  onApplyFilters,
  onClearFilters,
}: ProductsFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const categoryParam = searchParams.get('category');

    if (!categoryParam) return;

    const matchedCategory = categories.find(
      (category) =>
        String(category.id) === categoryParam ||
        normalizeValue(category.name) === normalizeValue(categoryParam)
    );

    if (!matchedCategory) return;

    onFiltersChange((current) => {
      if (current.categoryIds.includes(matchedCategory.id)) {
        return current;
      }

      return {
        ...current,
        categoryIds: [matchedCategory.id],
      };
    });
  }, [searchParams, onFiltersChange]);

  const toggleFilterPanel = () => {
    setIsOpen((current) => !current);
  };

  const closeFilterPanel = () => {
    setIsOpen(false);
  };

  const toggleCategory = (
    categoryId: number,
    checked: boolean
  ) => {
    onFiltersChange((current) => ({
      ...current,
      categoryIds: checked
        ? [...current.categoryIds, categoryId]
        : current.categoryIds.filter((id) => id !== categoryId),
    }));
  };

  const selectRating = (rating: number) => {
    onFiltersChange((current) => ({
      ...current,
      rating: current.rating === rating ? null : rating,
    }));
  };

  const handleMinPriceChange = (value: number) => {
    onFiltersChange((current) => ({
      ...current,
      minPrice: value,
      maxPrice: Math.max(value, current.maxPrice),
    }));
  };

  const handleMaxPriceChange = (value: number) => {
    onFiltersChange((current) => ({
      ...current,
      maxPrice: value,
      minPrice: Math.min(current.minPrice, value),
    }));
  };

  const toggleDiscountedOnly = (checked: boolean) => {
    onFiltersChange((current) => ({
      ...current,
      discountedOnly: checked,
    }));
  };

  const handleApply = () => {
    onApplyFilters();
    closeFilterPanel();
  };

  const handleClear = () => {
    onClearFilters();
    closeFilterPanel();
  };

  return (
    <div className="products-filter-wrapper">
      <button
        type="button"
        className="products-filter-toggle"
        onClick={toggleFilterPanel}
      >
        Filters
      </button>

      <aside
        className={`products-filter ${
          isOpen ? 'products-filter--open' : ''
        }`}
      >
        <h2 className="products-filter__title">Filters</h2>

        <section className="products-filter__group">
          <h3 className="products-filter__group-title">
            Categories
          </h3>

          {categories.map((category) => (
            <label
              key={category.id}
              className="products-filter__checkbox"
            >
              <input
                type="checkbox"
                checked={filters.categoryIds.includes(category.id)}
                onChange={(event) =>
                  toggleCategory(category.id, event.target.checked)
                }
              />

              <span>{category.name}</span>
            </label>
          ))}
        </section>

        <section className="products-filter__group">
          <div className="products-filter__section-header">
            <h3 className="products-filter__group-title">
              Price Range
            </h3>
          </div>

          <label className="products-filter__range-label">
            Min Price: {formatEGP(filters.minPrice)}

            <input
              type="range"
              min="0"
              max={MAX_PRICE}
              value={filters.minPrice}
              onChange={(event) =>
                handleMinPriceChange(Number(event.target.value))
              }
              className="products-filter__range"
            />
          </label>

          <label className="products-filter__range-label">
            Max Price: {formatEGP(filters.maxPrice)}

            <input
              type="range"
              min="0"
              max={MAX_PRICE}
              value={filters.maxPrice}
              onChange={(event) =>
                handleMaxPriceChange(Number(event.target.value))
              }
              className="products-filter__range"
            />
          </label>
        </section>

        <section className="products-filter__group">
          <h3 className="products-filter__group-title">
            Rating
          </h3>

          {ratings.map((rating) => (
            <label
              key={rating}
              className="products-filter__checkbox"
            >
              <input
                type="checkbox"
                checked={filters.rating === rating}
                onChange={() => selectRating(rating)}
              />

              <span>
                {'★'.repeat(rating)}
                {'☆'.repeat(5 - rating)} & up
              </span>
            </label>
          ))}
        </section>

        <section className="products-filter__group">
          <h3 className="products-filter__group-title">
            Offers
          </h3>

          <label className="products-filter__checkbox">
            <input
              type="checkbox"
              checked={filters.discountedOnly}
              onChange={(event) =>
                toggleDiscountedOnly(event.target.checked)
              }
            />

            <span>Discounted Products Only</span>
          </label>
        </section>

        <div className="products-filter__actions">
          <button
            type="button"
            className="products-filter__apply"
            onClick={handleApply}
          >
            Apply Filters
          </button>

          <button
            type="button"
            className="products-filter__clear"
            onClick={handleClear}
          >
            Clear Filters
          </button>
        </div>
      </aside>
    </div>
  );
}