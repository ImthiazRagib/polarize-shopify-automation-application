import {
  PRODUCTS,
  PRODUCTS_NOTES,
  PRODUCTS_DRAFTS,
  TAGS,
  PRODUCTS_MAIN_IMAGE,
  CATEGORIES,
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
 * Get categories with pagination and search
 */
export interface CategoriesQueryParams {
  page?: number;
  limit?: number;
  region?: string;
  search?: string;
}

export interface Category {
  _id: string;
  categoryName: string;
  categoryId?: string;
}

export interface CategoriesResponse {
  success: boolean;
  data: {
    list: Category[];
    total: number;
    page: number;
    limit: number;
    hasMore: boolean;
  };
}

export const getCategories = async (
  params: CategoriesQueryParams = {},
): Promise<CategoriesResponse> => {
  try {
    const response = await apiClient.get<CategoriesResponse>(CATEGORIES, {
      params: {
        page: params.page || 1,
        limit: params.limit || 10,
        region: params.region || "IT",
        search: params.search || "",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch categories:", error);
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

/**
 * Update product details
 */
export interface UpdateProductDetailsPayload {
  productId: string;
  title: string;
  brand?: string;
  categoryId?: string | null;
  pricingSettingStrategyId?: string | null;
  details?: {
    description?: {
      content: string;
      templateId: string;
    };
    tags?: string[];
    specification?: Array<{
      name: string;
      value: string;
    }>;
  };
  dynamicPolicies?: boolean;
  businessPolicies?: {
    shippingMethod?: string | null;
    returnPolicy?: string | null;
    paymentPolicy?: string | null;
    shippingPolicy?: string | null;
  };
  images?: Array<{
    _id: string;
    selected: boolean;
  }>;
  regionCity?: string;
  monitoring?: string[];
  variants?: {
    included?: string[];
    excluded?: string[];
  };
}

export interface UpdateProductDetailsResponse {
  success: boolean;
  message?: string;
  data?: Record<string, unknown>;
}

export const updateProductDetails = async (
  productId: string,
  payload: UpdateProductDetailsPayload,
): Promise<UpdateProductDetailsResponse> => {
  try {
    const response = await apiClient.put(
      `/product/draft/${productId}`,
      payload,
    );
    return response.data;
  } catch (error) {
    console.error("Failed to update product details:", error);
    throw error;
  }
};
