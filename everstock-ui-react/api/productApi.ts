import {
  apiFetch,
  parseApiResponse,
  type ApiResponse,
} from './ApiClient';

import { PRODUCT_ENDPOINTS } from '../config/apiConfig';

export type Product = {
  id: number;
  categoryId: number;
  name: string;
  slug: string;
  sku: string;
  brand: string | null;
  description: string;
  price: number;
  compareAtPrice: number | null;
  rating: number;
  reviewCount: number;
  featured: boolean;
  available: boolean;
  imageUrl?: string | null;
  stockQuantity: number;
};

export type ProductFilters = {
  categoryIds: number[];
  minPrice: number;
  maxPrice: number;
  rating: number | null;
  discountedOnly: boolean;
};

export type ProductPage = {
  items: Product[];
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
  first: boolean;
  last: boolean;
};

type GetProductsParams = {
  page: number;
  size: number;
  filters: ProductFilters;
};

export async function getProductsApi({
  page,
  size,
  filters,
}: GetProductsParams): Promise<ApiResponse<ProductPage>> {
  const params = new URLSearchParams({
    page: String(page),
    size: String(size),
    minPrice: String(filters.minPrice),
    maxPrice: String(filters.maxPrice),
    discountedOnly: String(filters.discountedOnly),
  });

  filters.categoryIds.forEach((categoryId) => {
    params.append('categoryIds', String(categoryId));
  });

  if (filters.rating !== null) {
    params.set('rating', String(filters.rating));
  }

  const response = await apiFetch(
    `${PRODUCT_ENDPOINTS.base}?${params.toString()}`,
    {
      method: 'GET',
    },
  );

  return parseApiResponse<ProductPage>(
    response,
    'Failed to fetch products',
  );
}