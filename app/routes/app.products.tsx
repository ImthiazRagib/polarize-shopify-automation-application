import { boundary } from "@shopify/shopify-app-react-router/server";
import { Page, Card, Text, Banner, BlockStack, Button, Icon } from "@shopify/polaris";
import { LockIcon } from "@shopify/polaris-icons";
import Table from "app/components/Table";
import { authenticate } from "app/shopify.server";
import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { useRouteError } from "react-router";
import { getAccessTokenFromCookie } from "app/utils/storage";
import { useState, useEffect } from "react";

// This loader still authenticates with Shopify (required for embedded app)
// But actual data fetching happens client-side with QuickDropX token
export const loader = async ({ request }: LoaderFunctionArgs) => {
  // Authenticate with Shopify (required for embedded app)
  await authenticate.admin(request);

  return {};
};

export default function Products() {
  const [hasToken, setHasToken] = useState<boolean>(false);
  const [isChecking, setIsChecking] = useState<boolean>(true);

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

  const handleLoginClick = () => {
    const currentUrl = window.location.href;
    const redirectUrl = `https://platform.quickdropx.com/login?redirect=${encodeURIComponent(currentUrl)}`;
    window.location.href = redirectUrl;
  };

  if (isChecking) {
    return (
      <Page fullWidth title="Products">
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
      <Page fullWidth title="Products">
        <BlockStack gap="400">
          <Banner tone="warning">
            <p>
              You need to authenticate with QuickDropX to view and manage products.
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
                      Please log in with your QuickDropX account to access products.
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
    <Page fullWidth title="Products">
      <div className="p-5">
        <Table />
      </div>
    </Page>
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
