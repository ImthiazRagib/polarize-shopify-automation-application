import { Button, Card, Text, BlockStack, Icon } from "@shopify/polaris";
import { LockIcon } from "@shopify/polaris-icons";

interface LoginPromptProps {
  onLoginClick: () => void;
}

export function LoginPrompt({ onLoginClick }: LoginPromptProps) {
  return (
    <div className="flex justify-center items-center min-h-[400px]">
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
                Please log in with your QuickDropX account to access the
                dashboard and manage your products.
              </Text>
            </BlockStack>
            <Button
              variant="primary"
              size="large"
              onClick={onLoginClick}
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
  );
}
