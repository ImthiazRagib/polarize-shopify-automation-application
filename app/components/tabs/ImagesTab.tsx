import { useState } from "react";
import {
  BlockStack,
  InlineStack,
  Text,
  Checkbox,
  InlineGrid,
  Box,
  Badge,
} from "@shopify/polaris";
import type { DraftProduct } from "../../data/draftProducts";

interface ImagesTabProps {
  product: DraftProduct;
}

export function ImagesTab({ product }: ImagesTabProps) {
  const [selectedImages, setSelectedImages] = useState<string[]>([]);

  const handleSelectImage = (imageId: string) => {
    if (selectedImages.includes(imageId)) {
      setSelectedImages(selectedImages.filter((id) => id !== imageId));
    } else {
      setSelectedImages([...selectedImages, imageId]);
    }
  };

  return (
    <BlockStack gap="400">
      {/* Header */}
      <InlineStack gap="200" blockAlign="center">
        <Checkbox label="" checked={false} onChange={() => {}} />
        <Text as="p" variant="bodyMd">
          {selectedImages.length} Images Selected:
        </Text>
      </InlineStack>

      {/* Images Grid */}
      <InlineGrid columns={{ xs: 2, sm: 3, md: 4, lg: 6 }} gap="400">
        {product.images.map((image: any) => (
          <div key={image.id} style={{ position: "relative" }}>
            {/* Checkbox Overlay */}
            <div
              style={{
                position: "absolute",
                top: "8px",
                left: "8px",
                zIndex: 2,
                background: "white",
                borderRadius: "4px",
                padding: "2px",
              }}
            >
              <Checkbox
                label=""
                checked={selectedImages.includes(image.id)}
                onChange={() => handleSelectImage(image.id)}
              />
            </div>

            {/* Main Image Badge (if applicable) */}
            {image.isMain && (
              <div
                style={{
                  position: "absolute",
                  bottom: "8px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 2,
                }}
              >
                <Badge tone="info">Main Image</Badge>
              </div>
            )}

            {/* Image */}
            <Box
              borderRadius="200"
              background="bg-surface-secondary"
              padding="0"
            >
              <img
                src={image.url}
                alt={`Product image ${image.id}`}
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  cursor: "pointer",
                  border: selectedImages.includes(image.id)
                    ? "2px solid #2c6ecb"
                    : "2px solid transparent",
                }}
                onClick={() => handleSelectImage(image.id)}
              />
            </Box>
          </div>
        ))}
      </InlineGrid>
    </BlockStack>
  );
}
