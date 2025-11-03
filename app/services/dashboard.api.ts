import { DASHBOARD } from "app/api/ApiEndpoints";
import { DashboardResponse } from "app/types/dashboard";
import { ProductsQueryParams } from "app/types/products";
import apiClient from "app/utils/apiClient";

export const getDashboard = async (
  params: ProductsQueryParams = {},
): Promise<DashboardResponse> => {
  try {
    const response = await apiClient.get<DashboardResponse>(DASHBOARD, {
      params,
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch dashboard:", error);
    throw error;
  }
};
