import { BlockStack, Box, Button, Text } from "@shopify/polaris";
import { EditIcon } from "@shopify/polaris-icons";
import { PRODUCTS_QUICK_EDIT } from "app/api/ApiEndpoints";
import { PLATFORM_URL } from "app/utils/constants";

import type { DraftProduct } from "../../data/draftProducts";

interface DescriptionTabProps {
  product: DraftProduct;
}

export function DescriptionTab({ product }: DescriptionTabProps) {
  // Check if description contains HTML tags
  const isHTML = (str: string) => {
    return /<[a-z][\s\S]*>/i.test(str);
  };

  // Parse the description to preserve formatting
  const renderDescription = () => {
    // If description contains HTML, render it directly
    if (isHTML(product.description)) {
      return (
        <div
          className="html-description-content"
          dangerouslySetInnerHTML={{ __html: product.description }}
        />
      );
    }

    // Otherwise, parse as plain text
    return product.description
      .split("\n")
      .map((line: string, index: number) => {
        // Check if line is empty
        if (line.trim() === "") {
          return <br key={index} />;
        }

        // Check if line starts with a number (bullet points)
        const bulletMatch = line.match(/^(\d+)\.(.*)/);
        if (bulletMatch) {
          return (
            <Text key={index} as="p" variant="bodyMd">
              <strong>{bulletMatch[1]}.</strong>
              {bulletMatch[2]}
            </Text>
          );
        }

        // Check if it's a section header
        if (
          line.includes("Bullet Points:") ||
          line.includes("Specification:") ||
          line.includes("Packing List:")
        ) {
          return (
            <Text key={index} as="p" variant="bodyMd" fontWeight="semibold">
              {line}
            </Text>
          );
        }

        // Regular text
        return (
          <Text key={index} as="p" variant="bodyMd">
            {line}
          </Text>
        );
      });
  };

  return (
    <>
      <style>{`
        .html-description-content {
          line-height: 1.6;
          color: var(--p-color-text);
        }
        .html-description-content h1,
        .html-description-content h2,
        .html-description-content h3,
        .html-description-content h4,
        .html-description-content h5,
        .html-description-content h6 {
          font-weight: 600;
          margin-top: 16px;
          margin-bottom: 8px;
        }
        .html-description-content h1 { font-size: 1.5rem; }
        .html-description-content h2 { font-size: 1.25rem; }
        .html-description-content h3 { font-size: 1.125rem; }
        .html-description-content p {
          margin-bottom: 12px;
        }
        .html-description-content ul,
        .html-description-content ol {
          margin-left: 24px;
          margin-bottom: 12px;
        }
        .html-description-content li {
          margin-bottom: 8px;
        }
        .html-description-content a {
          color: var(--p-color-text-link);
          text-decoration: underline;
        }
        .html-description-content strong,
        .html-description-content b {
          font-weight: 600;
        }
        .html-description-content hr {
          border: none;
          border-top: 1px solid var(--p-color-border);
          margin: 16px 0;
        }
        .html-description-content img {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          margin: 16px 0;
        }
        .html-description-content table {
          width: 100%;
          border-collapse: collapse;
          margin: 16px 0;
        }
        .html-description-content th,
        .html-description-content td {
          padding: 8px;
          border: 1px solid var(--p-color-border);
          text-align: left;
        }
        .html-description-content th {
          background-color: var(--p-color-bg-surface-secondary);
          font-weight: 600;
        }
      `}</style>
      <BlockStack gap="400">
        {/* Edit Button */}
        <div>
          <Button
            icon={EditIcon}
            onClick={() =>
              window.open(
                `${PLATFORM_URL}${PRODUCTS_QUICK_EDIT}?productId=${product?.id}&currentTab=description`,
                "_blank",
                "noopener,noreferrer",
              )
            }
            variant="plain"
          >
            Edit Product Description
          </Button>
        </div>

        {/* Description Content */}
        <Box padding="400" background="bg-surface-secondary" borderRadius="200">
          <BlockStack gap="300">{renderDescription()}</BlockStack>
        </Box>

        {/* Images in Description (if any) */}
        {product.images.length > 0 && (
          <div style={{ textAlign: "center", marginTop: "16px" }}>
            <img
              src={product.images[0].url}
              alt="Product"
              style={{
                maxWidth: "400px",
                width: "100%",
                borderRadius: "8px",
              }}
            />
          </div>
        )}
      </BlockStack>
    </>
  );
}
