import {
  PRODUCTS,
  PRODUCTS_NOTES,
  PRODUCTS_DRAFTS,
  TAGS,
  PRODUCTS_MAIN_IMAGE,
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

/**
 * Get tags with pagination and search
 */
export interface TagsQueryParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface TagsResponse {
  success: boolean;
  data: {
    list: string[];
    total: number;
    page: number;
    limit: number;
    hasMore: boolean;
  };
}

export const getTags = async (
  params: TagsQueryParams = {},
): Promise<TagsResponse> => {
  try {
    const response = await apiClient.get<TagsResponse>(TAGS, {
      params: {
        page: params.page || 1,
        limit: params.limit || 10,
        search: params.search || "",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch tags:", error);
    throw error;
  }
};

/**
 * Set product main image
 */
export const setProductMainImage = async (
  imageId: string,
): Promise<{ success: boolean; message?: string }> => {
  try {
    const response = await apiClient.put(`${PRODUCTS_MAIN_IMAGE}/${imageId}`);
    return response.data;
  } catch (error) {
    console.error("Failed to set main image:", error);
    throw error;
  }
};
