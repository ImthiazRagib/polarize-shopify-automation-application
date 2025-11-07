import { Page, Card, Text, BlockStack, Button, Icon, Banner } from "@shopify/polaris";
import { LockIcon } from "@shopify/polaris-icons";
import { useQuickDropXAuth } from "app/utils/hooks/useQuickDropXAuth";
import type { ReactNode } from "react";

interface QuickDropXAuthGateProps {
  children: ReactNode;
  pageTitle?: string;
  showBanner?: boolean;
  bannerMessage?: string;
  fullWidth?: boolean;
}

/**
 * Authentication gate component that checks for QuickDropX access token
 * Shows login prompt if no token is found, otherwise renders children
 *
 * @param children - Content to render when authenticated
 * @param pageTitle - Optional page title for wrapper
 * @param showBanner - Whether to show warning banner when not authenticated
 * @param bannerMessage - Custom banner message
 * @param fullWidth - Whether to use full width page layout
 */
export function QuickDropXAuthGate({
  children,
  pageTitle,
  showBanner = false,
  bannerMessage = "You need to authenticate with QuickDropX to access this content.",
  fullWidth = true,
}: QuickDropXAuthGateProps) {
  const { hasToken, isChecking, handleLoginRedirect } = useQuickDropXAuth();

  // Show loading state
  if (isChecking) {
    return (
      <Page fullWidth={fullWidth} title={pageTitle}>
        <div className="flex justify-center items-center min-h-[200px]">
          <Text as="p" variant="bodyLg">
            Loading...
          </Text>
        </div>
      </Page>
    );
  }

  // Show login prompt if no token
  if (!hasToken) {
    return (
      <Page fullWidth={fullWidth} title={pageTitle}>
        <BlockStack gap="400">
          {showBanner && (
            <Banner tone="warning">
              <p>{bannerMessage}</p>
            </Banner>
          )}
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
                      Please log in with your QuickDropX account to continue.
                    </Text>
                  </BlockStack>
                  <Button
                    variant="primary"
                    size="large"
                    onClick={handleLoginRedirect}
                    fullWidth
                  >
                    Login with QuickDropX
                  </Button>
                  <Text as="p" variant="bodySm" tone="subdued" alignment="center">
                    Don&apos;t have an account?{" "}
                    <a
                      href="https://platform.quickdropx.com/register"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--p-color-text-link)" }}
                    >
                      Sign up here
                    </a>
                  </Text>
                </BlockStack>
              </div>
            </Card>
          </div>
        </BlockStack>
      </Page>
    );
  }

  // Render children if authenticated
  return <>{children}</>;
}
