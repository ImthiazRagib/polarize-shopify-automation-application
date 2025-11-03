import { PRODUCTS } from "app/api/ApiEndpoints";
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
