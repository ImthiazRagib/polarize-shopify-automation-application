import { PRODUCTS } from "app/api/ApiEndpoints";
import apiClient from "app/utils/apiClient";

/**
 * Product interface matching API response
 */
export interface Product {
  _id: string;
  title: string;
  description?: string;
  price?: number;
  compareAtPrice?: number;
  images?: Array<{
    url: string;
    altText?: string;
  }>;
  mainImage?: {
    url: string;
    id?: string;
  };

  status?: string;
  vendor?: string;
  productType?: string;
  tags?: string[];
  variants?: Array<{
    id: string;
    title: string;
    price: string;
    sku?: string;
  }>;
  published?: {
    createdAt: string;
    updatedAt: string;
  };
}

/**
 * API response structure for products list
 */
export interface ProductsResponse {
  data: {
    list: Product[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

/**
 * Query parameters for fetching products
 */
export interface ProductsQueryParams {
  page?: number;
  limit?: number;
  sortOrder?: -1 | 1;
  sortBy?: string;
  expired?: boolean;
  search?: string;
  status?: string;
}

/**
 * Fetch products with pagination and search
 *
 * @param params - Query parameters for filtering and pagination
 * @returns Promise with products data
 *
 * @example
 * ```typescript
 * const data = await getProducts({
 *   page: 1,
 *   limit: 25,
 *   search: "shoes",
 *   sortOrder: -1
 * });
 * ```
 */
export const getProducts = async (
  params: ProductsQueryParams = {},
): Promise<ProductsResponse> => {
  try {
    const response = await apiClient.post<ProductsResponse>(
      PRODUCTS,
      {},
      {
        params,
      },
    );
    return response.data;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    throw error;
  }
};
