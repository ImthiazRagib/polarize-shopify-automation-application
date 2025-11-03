import {
  PRODUCTS,
  PRODUCTS_NOTES,
  PRODUCTS_DRAFTS,
} from "app/api/ApiEndpoints";
import { ProductsQueryParams, ProductsResponse } from "app/types/products";
import apiClient from "app/utils/apiClient";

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

/**
 * Update product note
 */
export const updateProductNote = async (
  productId: string,
  note: string,
): Promise<{ success: boolean; message?: string }> => {
  try {
    const response = await apiClient.put(`${PRODUCTS_NOTES}/${productId}`, {
      note,
    });
    return response.data;
  } catch (error) {
    console.error("Failed to update product note:", error);
    throw error;
  }
};

/**
 * Get draft products with pagination
 */
export const getDraftProducts = async (
  params: ProductsQueryParams = {},
): Promise<ProductsResponse> => {
  try {
    const response = await apiClient.get<ProductsResponse>(PRODUCTS_DRAFTS, {
      params: {
        ...params,
        status: "draft",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch draft products:", error);
    throw error;
  }
};
