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

interface ProductDetailProps {
  product: {
    id: number;
    name: string;
    displayName: string;
    image: string;
    uploaded: string;
    available: number;
    onHold: number;
    outOfStock: number;
    totalVariations: number;
    outOfStockDays: string;
    buyPrice: string;
    sellPrice: string;
    profit: string;
    buyItemId: string;
    sellItemId: string;
    sold: number;
    daysWithoutSale: number;
    asin: string;
    tags: string[];
    note: string;
    destination?: string;
    supplier?: string;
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
    id: product.id.toString(),
    title: product.name,
    image: product.image,
    destination: product.destination || "ai store test 1 2",
    supplier: product.supplier || "Aliexpress US",
    variantCount: product.variantCount || 3,
    sourceProductUrl:
      product.sourceProductUrl ||
      "https://www.aliexpress.com/item/1005001234567890.html",
    collections: [],
    tags: product.tags || [],
    shippingMethod: "Cheapest With Tracking",
    brand: "",
    stockMonitoring: false,
    priceMonitoring: false,
    autoOrder: true,
    description: `Product: ${product.name}

Price Information:
- Buy Price: ${product.buyPrice}
- Sell Price: ${product.sellPrice}
- Profit: ${product.profit}

Stock Information:
- Available: ${product.available}
- On Hold: ${product.onHold}
- Out of Stock: ${product.outOfStock}
- Total Variations: ${product.totalVariations}

Sales Information:
- Sold: ${product.sold}
- Days Without Sale: ${product.daysWithoutSale}
- ASIN: ${product.asin}`,
    variants: [
      {
        id: "v1",
        color: "Default",
        colorCode: "100001",
        status: (product.available > 0 ? "In Stock" : "Out of Stock") as
          | "In Stock"
          | "Out of Stock",
        buyId: product.buyItemId,
        price: product.buyPrice,
        image: product.image,
      },
    ],
    images: [{ id: "img1", url: product.image, isMain: true }],
    itemSpecifications: [
      { id: "spec1", key: "Buy Item ID", value: product.buyItemId },
      { id: "spec2", key: "Sell Item ID", value: product.sellItemId },
      { id: "spec3", key: "Uploaded", value: product.uploaded },
      { id: "spec4", key: "Available", value: product.available.toString() },
      { id: "spec5", key: "On Hold", value: product.onHold.toString() },
      {
        id: "spec6",
        key: "Out of Stock",
        value: product.outOfStock.toString(),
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
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
          </div>

          {/* Product Info */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <BlockStack gap="300">
              <Text as="h2" variant="headingLg" fontWeight="semibold">
                {product.name}
              </Text>
              <InlineStack gap="200" wrap>
                <InlineStack gap="100" align="center">
                  <Text as="span" variant="bodySm" tone="subdued">
                    Destination:
                  </Text>
                  <InlineStack gap="100" align="center">
                    <Icon source={ExternalIcon} tone="base" />
                    <Text as="span" variant="bodySm">
                      {product.destination}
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
                  Supplier: {product.supplier}
                </Text>
                <div
                  style={{
                    width: "1px",
                    height: "16px",
                    backgroundColor: "#e1e3e5",
                  }}
                />
                <Text as="span" variant="bodySm" tone="subdued">
                  Variants: {product.variantCount}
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
                {product.tags.map((tag, index) => (
                  <Badge key={index} tone={index === 0 ? "info" : undefined}>
                    {tag}
                  </Badge>
                ))}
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
