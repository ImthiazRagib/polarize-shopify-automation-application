import { BlockStack, Icon, Modal, Text } from "@shopify/polaris";
import { LockIcon } from "@shopify/polaris-icons";
import { PLATFORM_URL } from "app/utils/constants";

interface LoginModalProps {
  isOpen: boolean;
  onLoginClick: () => void;
}

export function LoginModal({ isOpen, onLoginClick }: LoginModalProps) {
  return (
    <Modal open={isOpen} onClose={() => !isOpen} title="">
      <Modal.Section>
        <div className="flex justify-center items-center p-5">
          <div className="text-center" style={{ maxWidth: "500px" }}>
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
              <button
                onClick={onLoginClick}
                className="w-full bg-primary text-white py-2 rounded-md font-bold cursor-pointer"
              >
                Login with QuickDropX
              </button>
              <Text as="p" variant="bodySm" tone="subdued" alignment="center">
                Don&apos;t have an account?{" "}
                <a
                  href={`${PLATFORM_URL}/signup`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--p-color-text-link)" }}
                >
                  Sign up here
                </a>
              </Text>
            </BlockStack>
          </div>
        </div>
      </Modal.Section>
    </Modal>
  );
}
