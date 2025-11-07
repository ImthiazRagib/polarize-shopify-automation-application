/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useMemo } from "react";
import {
  BlockStack,
  InlineStack,
  Text,
  Checkbox,
  InlineGrid,
  Box,
  Badge,
  Banner,
} from "@shopify/polaris";
import type { DraftProduct } from "../../data/draftProducts";
import { setProductMainImage } from "../../services/products.api";
import { PLATFORM_URL } from "app/utils/constants";
import { PRODUCTS_QUICK_EDIT } from "app/api/ApiEndpoints";

interface ImagesTabProps {
  product: DraftProduct;
}

export function ImagesTab({ product }: ImagesTabProps) {
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [mainImageId, setMainImageId] = useState<string>(
    product.images.find((img: any) => img.isMain)?.id || product.images[0]?.id,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // const handleSelectImage = (imageId: string) => {
  //   if (selectedImages.includes(imageId)) {
  //     setSelectedImages(selectedImages.filter((id) => id !== imageId));
  //   } else {
  //     setSelectedImages([...selectedImages, imageId]);
  //   }
  // };

  // Sort images so main image is always first
  const sortedImages = useMemo(() => {
    return [...product.images].sort((a: any, b: any) => {
      if (a.id === mainImageId) return -1;
      if (b.id === mainImageId) return 1;
      return 0;
    });
  }, [product.images, mainImageId]);

  const handleSetMainImage = async (imageId: string) => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await setProductMainImage(imageId);
      if (response.success) {
        setMainImageId(imageId);
        setSuccess("Main image updated successfully!");
        setTimeout(() => setSuccess(null), 3000);
      }
    } catch (err) {
      setError("Failed to set main image. Please try again.");
      console.error("Error setting main image:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <BlockStack gap="400">
      {/* Success/Error Messages */}
      {success && (
        <Banner tone="success" onDismiss={() => setSuccess(null)}>
          {success}
        </Banner>
      )}
      {error && (
        <Banner tone="critical" onDismiss={() => setError(null)}>
          {error}
        </Banner>
      )}

      {/* Header */}
      <InlineStack gap="200" blockAlign="center">
        <Checkbox label="" checked={false} onChange={() => {}} />
        <Text as="p" variant="bodyMd">
          {selectedImages.length} Images Selected:
        </Text>
      </InlineStack>

      {/* Images Grid */}
      <InlineGrid columns={{ xs: 2, sm: 3, md: 4, lg: 6 }} gap="400">
        {sortedImages.map((image: any) => (
          <div
            key={image.id}
            style={{ position: "relative" }}
            onMouseEnter={() => setHoveredImage(image.id)}
            onMouseLeave={() => setHoveredImage(null)}
          >
            {/* Checkbox Overlay */}
            {/* <div
              style={{
                position: "absolute",
                top: "8px",
                left: "8px",
                zIndex: 3,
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
            </div> */}

            {/* Hover Overlay */}
            {hoveredImage === image.id && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: "rgba(0, 0, 0, 0.5)",
                  borderRadius: "8px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "8px",
                  zIndex: 2,
                  padding: "16px",
                }}
              >
                {mainImageId !== image.id && (
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleSetMainImage(image.id)}
                      disabled={isLoading}
                      className="text-white px-3 py-1 bg-success rounded-md border border-white hover:bg-primary hover:border-primary cursor-pointer"
                    >
                      SET AS MAIN IMAGE
                    </button>
                    <button
                      onClick={() =>
                        window.open(
                          `${PLATFORM_URL}${PRODUCTS_QUICK_EDIT}?productId=${product?.id}&currentTab=images`,
                          "_blank",
                          "noopener,noreferrer",
                        )
                      }
                      disabled={isLoading}
                      className="text-white px-3 py-1 bg-success rounded-md border border-white hover:bg-primary hover:border-primary cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                )}
                {mainImageId === image.id && (
                  <div
                    style={{
                      background: "#F79A20",
                      color: "white",
                      padding: "8px 16px",
                      borderRadius: "4px",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    Main Image
                  </div>
                )}
              </div>
            )}

            {/* Main Image Badge */}
            {mainImageId === image.id && (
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
                alt={`Product ${image.id}`}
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
              />
            </Box>
          </div>
        ))}
      </InlineGrid>
    </BlockStack>
  );
}
