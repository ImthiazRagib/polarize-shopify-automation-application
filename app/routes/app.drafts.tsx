/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import {
  Page,
  Card,
  Button,
  InlineStack,
  Badge,
  BlockStack,
  Pagination,
  Select,
  Text,
} from "@shopify/polaris";
import { PlusCircleIcon } from "@shopify/polaris-icons";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { DraftProductRow } from "../components/DraftProductRow";
import { dummyDraftProducts } from "../data/draftProducts";
import { ProtectedRoute } from "app/components/auth/ProtectedRoute";
import type { HeadersFunction } from "react-router";
import { useRouteError } from "react-router";

export default function DraftsPage() {
  const draftProducts = dummyDraftProducts;
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState("10");

  const totalProducts = draftProducts.length;
  const totalPages = Math.ceil(totalProducts / parseInt(itemsPerPage));

  const handleSelectProduct = (productId: string) => {
    if (selectedProducts.includes(productId)) {
      setSelectedProducts(selectedProducts.filter((id) => id !== productId));
    } else {
      setSelectedProducts([...selectedProducts, productId]);
    }
  };

  const handlePageChange = (direction: "previous" | "next") => {
    if (direction === "next" && currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    } else if (direction === "previous" && currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <ProtectedRoute>
      <Page title="Drafts" fullWidth>
      <BlockStack gap="400">
        {/* Filter Section */}
        <Card>
          <InlineStack align="space-between" blockAlign="center">
            <InlineStack gap="300" blockAlign="center">
              <Badge tone="info">Drafts</Badge>
              <Text as="span" variant="bodyMd" fontWeight="semibold">
                {totalProducts}
              </Text>
            </InlineStack>
            <Button icon={PlusCircleIcon} variant="plain">
              Add filter
            </Button>
          </InlineStack>
        </Card>

        {/* Products List */}
        <Card padding="0">
          {draftProducts.map((product: any) => (
            <DraftProductRow
              key={product.id}
              product={product}
              selected={selectedProducts.includes(product.id)}
              onSelect={handleSelectProduct}
            />
          ))}
        </Card>

        {/* Pagination */}
        <Card>
          <InlineStack align="space-between" blockAlign="center">
            {/* Page Navigation */}
            <Pagination
              hasPrevious={currentPage > 1}
              onPrevious={() => handlePageChange("previous")}
              hasNext={currentPage < totalPages}
              onNext={() => handlePageChange("next")}
              label={
                <InlineStack gap="200">
                  <Text as="span" variant="bodySm">
                    Page {currentPage}
                  </Text>
                </InlineStack>
              }
            />

            {/* Items Per Page & Total Count */}
            <InlineStack gap="300" blockAlign="center">
              <Text as="span" variant="bodySm">
                Show
              </Text>
              <div style={{ width: "80px" }}>
                <Select
                  label=""
                  labelInline
                  options={[
                    { label: "10", value: "10" },
                    { label: "20", value: "20" },
                    { label: "50", value: "50" },
                  ]}
                  value={itemsPerPage}
                  onChange={setItemsPerPage}
                />
              </div>
              <Text as="span" variant="bodySm">
                Out of {totalProducts}
              </Text>
            </InlineStack>
          </InlineStack>
        </Card>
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
