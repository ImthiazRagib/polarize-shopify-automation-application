import { useState } from "react";
import { BlockStack, Button, Text, Box } from "@shopify/polaris";
import { EditIcon } from "@shopify/polaris-icons";
import type { DraftProduct } from "../../data/draftProducts";

interface DescriptionTabProps {
  product: DraftProduct;
}

export function DescriptionTab({ product }: DescriptionTabProps) {
  const [isEditing, setIsEditing] = useState(false);

  // Parse the description to preserve formatting
  const renderDescription = () => {
    return product.description.split("\n").map((line: string, index: number) => {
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
    <BlockStack gap="400">
      {/* Edit Button */}
      <div>
        <Button
          icon={EditIcon}
          onClick={() => setIsEditing(!isEditing)}
          variant="plain"
        >
          Edit Product Description
        </Button>
      </div>

      {/* Description Content */}
      <Box
        padding="400"
        background="bg-surface-secondary"
        borderRadius="200"
      >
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
  );
}
