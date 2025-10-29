/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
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
  Icon,
  Banner,
} from "@shopify/polaris";
import { PlusCircleIcon, LockIcon } from "@shopify/polaris-icons";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { DraftProductRow } from "../components/DraftProductRow";
import { dummyDraftProducts } from "../data/draftProducts";
import { authenticate } from "app/shopify.server";
import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { useRouteError } from "react-router";
import { getAccessTokenFromCookie } from "app/utils/storage";

// This loader still authenticates with Shopify (required for embedded app)
// But actual data fetching happens client-side with QuickDropX token
export const loader = async ({ request }: LoaderFunctionArgs) => {
  // Authenticate with Shopify (required for embedded app)
  await authenticate.admin(request);

  return {};
};

export default function DraftsPage() {
  const [hasToken, setHasToken] = useState<boolean>(false);
  const [isChecking, setIsChecking] = useState<boolean>(true);
  // Use mock data for now - will be fetched from API with token in future
  const draftProducts = dummyDraftProducts;
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState("10");

  const totalProducts = draftProducts.length;
  const totalPages = Math.ceil(totalProducts / parseInt(itemsPerPage));

  useEffect(() => {
    const checkToken = () => {
      const token = getAccessTokenFromCookie();
      setHasToken(!!token);
      setIsChecking(false);
    };

    checkToken();

    // Check token on window focus
    const handleFocus = () => {
      checkToken();
    };

    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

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

  const handleLoginClick = () => {
    const currentUrl = window.location.href;
    const redirectUrl = `https://platform.quickdropx.com/login?redirect=${encodeURIComponent(currentUrl)}`;
    window.location.href = redirectUrl;
  };

  if (isChecking) {
    return (
      <Page title="Drafts" fullWidth>
        <div className="flex justify-center items-center min-h-[200px]">
          <Text as="p" variant="bodyLg">
            Loading...
          </Text>
        </div>
      </Page>
    );
  }

  if (!hasToken) {
    return (
      <Page title="Drafts" fullWidth>
        <BlockStack gap="400">
          <Banner tone="warning">
            <p>
              You need to authenticate with QuickDropX to view and manage draft products.
            </p>
          </Banner>
          <div className="flex justify-center items-center min-h-[300px]">
            <Card>
              <div className="p-8 text-center" style={{ maxWidth: "500px" }}>
                <BlockStack gap="400">
                  <div className="flex justify-center">
                    <div
                      style={{
                        width: "64px",
                        height: "64px",
                        borderRadius: "50%",
                        background: "var(--p-color-bg-surface-secondary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon source={LockIcon} tone="base" />
                    </div>
                  </div>
                  <BlockStack gap="200">
                    <Text as="h2" variant="headingLg" alignment="center">
                      Authentication Required
                    </Text>
                    <Text as="p" variant="bodyMd" tone="subdued" alignment="center">
                      Please log in with your QuickDropX account to access draft products.
                    </Text>
                  </BlockStack>
                  <Button
                    variant="primary"
                    size="large"
                    onClick={handleLoginClick}
                    fullWidth
                  >
                    Login with QuickDropX
                  </Button>
                </BlockStack>
              </div>
            </Card>
          </div>
        </BlockStack>
      </Page>
    );
  }

  return (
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
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
