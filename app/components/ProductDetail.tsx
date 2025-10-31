/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Badge,
  BlockStack,
  Box,
  Button,
  Card,
  Icon,
  InlineStack,
  Tabs,
  Text,
} from "@shopify/polaris";
import {
  ArrowLeftIcon,
  ExternalIcon,
  MenuVerticalIcon,
} from "@shopify/polaris-icons";
import { useState } from "react";
import { DescriptionTab } from "./tabs/DescriptionTab";
import { ImagesTab } from "./tabs/ImagesTab";
import { ItemSpecificationsTab } from "./tabs/ItemSpecificationsTab";
import { ProductTab } from "./tabs/ProductTab";
import { VariantsTab } from "./tabs/VariantsTab";
import GlobalButton from "./ui/GlobalButton";
import Image from "./Image";

interface ProductDetailProps {
  product: {
    _id?: string | number;
    name?: string;
    title?: string;
    originalTitle?: string;
    displayName?: string;
    image?: string;
    mainImage?: { url: string };
    uploaded?: string;
    updatedAt?: string;
    available?: number;
    productCount?: {
      available: number;
      onHold: number;
      outOfStock: number;
    };
    onHold?: number;
    outOfStock?: number;
    totalVariations?: number;
    totalVariants?: number;
    outOfStockDays?: string;
    buyPrice?: string;
    sellPrice?: string;
    profit?: string;
    minProfit?: string | number;
    maxProfit?: string | number;
    buyItemId?: string;
    productItemId?: string;
    sellItemId?: string;
    published?: {
      itemId?: string;
      quantity?: {
        sold: number;
      };
    };
    sold?: number;
    daysWithoutSale?: number;
    asin?: string;
    tags?: string[];
    details?: {
      tags?: string[];
    };
    note?: string;
    destination?: string | { _id: string; name: string; [key: string]: any };
    supplier?: string | { _id: string; name: string; [key: string]: any };
    variantCount?: number;
    sourceProductUrl?: string;
  };
  onBack: () => void;
}

export function ProductDetail({ product, onBack }: ProductDetailProps) {
  const [selectedTab, setSelectedTab] = useState(0);

  const tabs = [
    {
      key: 0,
      id: "product",
      content: "Product",
      panelID: "product-panel",
      component: ProductTab,
    },
    {
      key: 1,
      id: "description",
      content: "Description",
      panelID: "description-panel",
      component: DescriptionTab,
    },
    {
      key: 2,
      id: "variants",
      content: "Variants",
      badge: product.variantCount?.toString() || "0",
      panelID: "variants-panel",
      component: VariantsTab,
    },
    {
      key: 3,
      id: "images",
      content: "Images",
      panelID: "images-panel",
      component: ImagesTab,
    },
    {
      key: 4,
      id: "item-specifications",
      content: "Item Specifications",
      panelID: "item-specifications-panel",
      component: ItemSpecificationsTab,
    },
  ];

  // Convert product data to match DraftProduct interface
  const draftProduct = {
    id: product._id?.toString() || "unknown",
    title: product.originalTitle || product.title || product.name || "Untitled",
    image: product.mainImage?.url || product.image || "",
    destination:
      typeof product.destination === "string"
        ? product.destination
        : product.destination?.name || "Unknown",
    supplier:
      typeof product.supplier === "string"
        ? product.supplier
        : product.supplier?.name || "Unknown",
    variantCount: product.variantCount || product.totalVariants || 0,
    sourceProductUrl: product.sourceProductUrl || "#",
    collections: [],
    tags: product?.details?.tags || product?.tags || [],
    shippingMethod: "Cheapest With Tracking",
    brand: "",
    stockMonitoring: false,
    priceMonitoring: false,
    autoOrder: true,
    description: `Product: ${product.originalTitle || product.title || product.name || "Untitled"}

Price Information:
- Buy Price: ${product.buyPrice || "N/A"}
- Sell Price: ${product.sellPrice || "N/A"}
- Profit: ${product.minProfit || product.profit || "N/A"} - ${product.maxProfit || ""}

Stock Information:
- Available: ${product.productCount?.available || product.available || 0}
- On Hold: ${product.productCount?.onHold || product.onHold || 0}
- Out of Stock: ${product.productCount?.outOfStock || product.outOfStock || 0}
- Total Variations: ${product.totalVariants || product.totalVariations || 0}

Sales Information:
- Sold: ${product.published?.quantity?.sold || product.sold || 0}
- Days Without Sale: ${product.daysWithoutSale || 0}
- ASIN: ${product.asin || "N/A"}`,
    variants: [
      {
        id: "v1",
        color: "Default",
        colorCode: "100001",
        status: ((product.productCount?.available || product.available || 0) > 0
          ? "In Stock"
          : "Out of Stock") as "In Stock" | "Out of Stock",
        buyId: product.productItemId || product.buyItemId || "N/A",
        price: product.buyPrice || "N/A",
        image: product.mainImage?.url || product.image || "",
      },
    ],
    images: [
      {
        id: "img1",
        url: product.mainImage?.url || product.image || "",
        isMain: true,
      },
    ],
    itemSpecifications: [
      {
        id: "spec1",
        key: "Buy Item ID",
        value: product.productItemId || product.buyItemId || "N/A",
      },
      {
        id: "spec2",
        key: "Sell Item ID",
        value: product.published?.itemId || product.sellItemId || "N/A",
      },
      {
        id: "spec3",
        key: "Uploaded",
        value: product.uploaded || product.updatedAt || "N/A",
      },
      {
        id: "spec4",
        key: "Available",
        value: (
          product?.productCount?.available ||
          product.available ||
          0
        ).toString(),
      },
      {
        id: "spec5",
        key: "On Hold",
        value: (
          product?.productCount?.onHold ||
          product.onHold ||
          0
        ).toString(),
      },
      {
        id: "spec6",
        key: "Out of Stock",
        value: (
          product?.productCount?.outOfStock ||
          product.outOfStock ||
          0
        ).toString(),
      },
    ],
  };

  return (
    <BlockStack gap="400">
      {/* Back Button */}
      <div>
        <Button icon={ArrowLeftIcon} onClick={onBack}>
          Back to Products
        </Button>
      </div>

      {/* Product Header */}
      <Card>
        <div className="flex gap-4 w-full justify-start items-start">
          {/* Product Image */}
          <div className="w-16 h-16 shrink-0">
            {/* <img
              src={product.mainImage?.url || product.image || ""}
              alt={product.originalTitle || product.title || product.name || ""}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            /> */}
            <Image
              src={product.mainImage?.url}
              className="w-16 h-16 object-cover"
            />
          </div>

          {/* Product Info */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <BlockStack gap="300">
              <Text as="h2" variant="headingLg" fontWeight="semibold">
                {product.originalTitle ||
                  product.title ||
                  product.name ||
                  "Untitled Product"}
              </Text>
              <InlineStack gap="200" wrap>
                <InlineStack gap="100" align="center">
                  <Text as="span" variant="bodySm" tone="subdued">
                    Destination:
                  </Text>
                  <InlineStack gap="100" align="center">
                    <Icon source={ExternalIcon} tone="base" />
                    <Text as="span" variant="bodySm">
                      {typeof product.destination === "string"
                        ? product.destination
                        : product.destination?.name || "N/A"}
                    </Text>
                  </InlineStack>
                </InlineStack>
                <div
                  style={{
                    width: "1px",
                    height: "16px",
                    backgroundColor: "#e1e3e5",
                  }}
                />
                <Text as="span" variant="bodySm" tone="subdued">
                  Supplier:{" "}
                  {typeof product.supplier === "string"
                    ? product.supplier
                    : product.supplier?.name || "N/A"}
                </Text>
                <div
                  style={{
                    width: "1px",
                    height: "16px",
                    backgroundColor: "#e1e3e5",
                  }}
                />
                <Text as="span" variant="bodySm" tone="subdued">
                  Variants: {product.variantCount || product.totalVariants || 0}
                </Text>
                <a
                  href={product.sourceProductUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#2c6ecb", textDecoration: "none" }}
                >
                  <Text as="span" variant="bodySm">
                    View Source Product
                  </Text>
                </a>
              </InlineStack>

              {/* Tags */}
              <InlineStack gap="200">
                {(product?.details?.tags || product?.tags || []).map(
                  (tag: string, index: number) => (
                    <Badge key={index} tone={index === 0 ? "info" : undefined}>
                      {tag}
                    </Badge>
                  ),
                )}
              </InlineStack>
            </BlockStack>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 items-center">
            <MenuVerticalIcon className="w-5 h-5" />
            <GlobalButton
              title="Save"
              isLoading={true}
              onClick={() => console.log("asads")}
            />
          </div>
        </div>
      </Card>

      {/* Product Details Tabs */}
      <Card>
        <Tabs tabs={tabs} selected={selectedTab} onSelect={setSelectedTab}>
          <Box padding="400">
            {tabs.map((tab) =>
              tab.key === selectedTab ? (
                <tab.component key={tab.key} product={draftProduct} />
              ) : null,
            )}
          </Box>
        </Tabs>
      </Card>
    </BlockStack>
  );
}
