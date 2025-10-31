import { useState, useEffect, useCallback } from "react";
import {
  Page,
  Card,
  DataTable,
  Badge,
  Text,
  Spinner,
  Banner,
  EmptyState,
  TextField,
  InlineStack,
  BlockStack,
  Pagination,
  Icon,
} from "@shopify/polaris";
import {
  DeleteIcon,
  MenuVerticalIcon,
  SearchIcon,
} from "@shopify/polaris-icons";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { ProtectedRoute } from "app/components/auth";
import { getProducts, type ProductsResponse } from "app/services/products.api";
import type { HeadersFunction } from "react-router";
import { useRouteError } from "react-router";
import Image from "app/components/Image";
import { truncateString } from "app/utils/helper";
import moment from "moment";
import { NoteAddIcon } from "@shopify/polaris-icons";

export default function Products() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [products, setProducts] = useState<ProductsResponse | null>(null);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    search: "",
    sortBy: "published.createdAt",
    sortOrder: -1 as -1 | 1,
  });
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 500);
    return () => clearTimeout(timer);
  }, [filters.search]);

  // Fetch products when filters change
  const loadProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await getProducts({
        ...filters,
        search: debouncedSearch || undefined,
      });
      setProducts(response);
    } catch (err: unknown) {
      console.error("Failed to fetch products:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load products. Please try again.",
      );
      setProducts(null);
    } finally {
      setIsLoading(false);
    }
  }, [filters.page, debouncedSearch]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Handlers
  const handleSearchChange = (value: string) => {
    setFilters((prev) => ({ ...prev, search: value, page: 1 }));
  };

  const handlePageChange = (direction: "previous" | "next") => {
    setFilters((prev) => ({
      ...prev,
      page: direction === "next" ? prev.page + 1 : prev.page - 1,
    }));
  };

  // Convert products to table rows
  const rows =
    products?.data?.list?.map((product) => [
      <div key={product._id} className="flex gap-2 items-center">
        <Image src={product.mainImage?.url} title={product.title} />

        <span className="flex font-bold">
          {truncateString(product.title, 50)}
        </span>
      </div>,
      <div key={product._id} className="flex gap-2 items-center align-middle">
        {moment("2025-10-21").format("MMM DD, YYYY")}
      </div>,
      <div key={product._id} className="flex gap-2">
        <div>
          <NoteAddIcon className="w-5 h-5" />
        </div>
        <div>
          <DeleteIcon className="w-5 h-5" />
        </div>
        <div>
          <MenuVerticalIcon className="w-5 h-5" />
        </div>
      </div>,
      <div key={product._id}>
        <span className="bg-[#b4fed2] px-2 py-1 rounded-md ">1</span>
      </div>,
      <div key={product._id}>
        <div>Buy: </div>
      </div>,
      product.status ? (
        <Badge tone={product.status === "ACTIVE" ? "success" : "info"}>
          {product.status}
        </Badge>
      ) : (
        "—"
      ),
      product.price ? `$${product.price.toFixed(2)}` : "—",
      product.published?.createdAt
        ? new Date(product.published.createdAt).toLocaleDateString()
        : "—",
    ]) || [];

  const hasProducts = (products?.data?.list?.length || 0) > 0;
  const totalProducts = products?.data?.list?.length || 0;
  const totalPages = products?.data?.totalPages || 1;

  return (
    <ProtectedRoute>
      <Page
        fullWidth
        title="Products"
        subtitle={`${totalProducts} products`}
        primaryAction={{
          content: "Refresh",
          onAction: loadProducts,
          loading: isLoading,
        }}
      >
        <BlockStack gap="400">
          {/* Search */}
          <div className="flex ">
            <TextField
              label=""
              value={filters.search}
              onChange={handleSearchChange}
              placeholder="Search products..."
              prefix={<Icon source={SearchIcon} />}
              clearButton
              onClearButtonClick={() => handleSearchChange("")}
              autoComplete="off"
            />
          </div>

          {/* Error State */}
          {error && (
            <Banner tone="critical" onDismiss={() => setError(null)}>
              <p>{error}</p>
            </Banner>
          )}

          {/* Loading State */}
          {isLoading && (
            <Card>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "48px",
                }}
              >
                <BlockStack gap="200" inlineAlign="center">
                  <Spinner size="large" />
                  <Text as="p" variant="bodyMd" tone="subdued">
                    Loading products...
                  </Text>
                </BlockStack>
              </div>
            </Card>
          )}

          {/* Empty State */}
          {!isLoading && !hasProducts && !error && (
            <Card>
              <EmptyState
                heading={
                  filters.search ? "No products found" : "No products available"
                }
                image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
              >
                <p>
                  {filters.search
                    ? `No products match your search "${filters.search}". Try adjusting your search terms.`
                    : "There are no products available at the moment."}
                </p>
              </EmptyState>
            </Card>
          )}

          {/* Products Table */}
          {!isLoading && hasProducts && (
            <Card padding="0">
              <DataTable
                columnContentTypes={[
                  "text",
                  "text",
                  "text",
                  "text",
                  "text",
                  "numeric",
                  "text",
                ]}
                headings={[
                  "Product",
                  "Uploaded",
                  "Actions",
                  "Availability",
                  "Price",
                  "Status",
                  "Price",
                  "Published",
                ]}
                rows={rows}
                hoverable
                fixedFirstColumns={2}
              />
            </Card>
          )}

          {/* Pagination */}
          {!isLoading && hasProducts && (
            <Card>
              <InlineStack align="space-between" blockAlign="center">
                <Pagination
                  hasPrevious={filters.page > 1}
                  onPrevious={() => handlePageChange("previous")}
                  hasNext={filters.page < totalPages}
                  onNext={() => handlePageChange("next")}
                  label={
                    <Text as="span" variant="bodySm">
                      Page {filters.page} of {totalPages}
                    </Text>
                  }
                />
                <Text as="span" variant="bodySm" tone="subdued">
                  Showing {(filters.page - 1) * filters.limit + 1} -{" "}
                  {Math.min(filters.page * filters.limit, totalProducts)} of{" "}
                  {totalProducts}
                </Text>
              </InlineStack>
            </Card>
          )}
        </BlockStack>
      </Page>
    </ProtectedRoute>
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
