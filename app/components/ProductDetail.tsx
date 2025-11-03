/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  ActionList,
  Badge,
  BlockStack,
  Button,
  Card,
  Icon,
  InlineStack,
  Popover,
  Text,
} from "@shopify/polaris";
import {
  ArrowLeftIcon,
  DeleteIcon,
  EditIcon,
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
import Tabs from "./Tabs";

interface ProductDetailProps {
  product: any; // Using any to handle full API response with all nested properties
  onBack: () => void;
}

export function ProductDetail({ product, onBack }: ProductDetailProps) {
  const [activeTab, setActiveTab] = useState("product");
  const [actionMenuOpen, setActionMenuOpen] = useState(false);

  const handleEdit = () => {
    console.log("Edit product:", product);
    // TODO: Implement edit functionality
    setActionMenuOpen(false);
  };

  const handleDelete = () => {
    console.log("Delete product:", product);
    // TODO: Implement delete functionality
    setActionMenuOpen(false);
  };

  const tabs = [
    {
      label: "Product",
      value: "product",
      component: ProductTab,
    },
    {
      label: "Description",
      value: "description",
      component: DescriptionTab,
    },
    {
      label: "Variants",
      value: "variants",
      count: product.variantCount || product.totalVariants || 0,
      component: VariantsTab,
    },
    {
      label: "Images",
      value: "images",
      component: ImagesTab,
    },
    {
      label: "Item Specifications",
      value: "item-specifications",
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
        : product.store?.name || product.destination?.name || "Unknown",
    supplier:
      typeof product.supplier === "string"
        ? product.supplier
        : product.userSupplier?.name ||
          product.supplier?.name ||
          "Unknown",
    variantCount: product.variantCount || product.totalVariants || 0,
    sourceProductUrl: product.productURL || product.sourceProductUrl || "#",
    collections: [],
    tags: product?.details?.tags || product?.tags || [],
    shippingMethod:
      product.businessPolicy?.shippingMethod || "Cheapest With Tracking",
    brand:
      product?.details?.specification?.find(
        (spec: any) => spec.name === "Marchio" || spec.name === "Brand",
      )?.value || "",
    stockMonitoring: product.monitoring?.includes("STOCK_MONITORING") || false,
    priceMonitoring: product.monitoring?.includes("PRICE_MONITORING") || false,
    autoOrder: true,
    description:
      product?.details?.description?.content ||
      `Product: ${product.originalTitle || product.title || product.name || "Untitled"}

Price Information:
- Buy Price: €${product.pricing?.buyPrice || product.buyMinPrice || "N/A"}
- Sell Price: €${product.pricing?.sellPrice || product.sellMinPrice || "N/A"}
- Profit: €${product.pricing?.totalProfit || product.minProfit || "N/A"}

Stock Information:
- Available: ${product.productCount?.available || product.available || 0}
- On Hold: ${product.productCount?.onHold || product.onHold || 0}
- Out of Stock: ${product.productCount?.outOfStock || product.outOfStock || 0}
- Total Variations: ${product.totalVariants || product.totalVariations || 0}

Sales Information:
- Sold: ${product.published?.quantity?.sold || product.sold || 0}
- Days Without Sale: ${product.daysWithoutSale || product.dws || 0}`,
    variants: [
      {
        id: product._id?.toString() || "v1",
        color: "Default",
        colorCode: product.variantKey || "100001",
        status: ((product.productCount?.available || product.available || 0) > 0
          ? "In Stock"
          : "Out of Stock") as "In Stock" | "Out of Stock",
        buyId:
          product.productItemId ||
          product.general?.buyId ||
          product.buyItemId ||
          "N/A",
        price: `€${product.pricing?.buyPrice || product.buyMinPrice || "N/A"}`,
        image: product.mainImage?.url || product.image || "",
      },
    ],
    images:
      product.images?.map((img: any, index: number) => ({
        id: img._id || `img${index + 1}`,
        url: img.url || "",
        isMain: img.isMain || false,
      })) || [
        {
          id: "img1",
          url: product.mainImage?.url || product.image || "",
          isMain: true,
        },
      ],
    itemSpecifications:
      product?.details?.specification?.map((spec: any, index: number) => ({
        id: spec._id || `spec${index + 1}`,
        key: spec.name,
        value: spec.value,
      })) || [
        {
          id: "spec1",
          key: "Buy Item ID",
          value:
            product.productItemId ||
            product.general?.buyId ||
            product.buyItemId ||
            "N/A",
        },
        {
          id: "spec2",
          key: "Sell Item ID",
          value: product.published?.itemId || product.sellItemId || "N/A",
        },
        {
          id: "spec3",
          key: "Uploaded",
          value: product.createdAt || product.uploaded || product.updatedAt || "N/A",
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
            <Popover
              active={actionMenuOpen}
              activator={
                <button
                  onClick={() => setActionMenuOpen(!actionMenuOpen)}
                  className="cursor-pointer"
                  type="button"
                >
                  <Icon source={MenuVerticalIcon} />
                </button>
              }
              onClose={() => setActionMenuOpen(false)}
              autofocusTarget="none"
            >
              <ActionList
                items={[
                  {
                    content: "Edit",
                    icon: EditIcon,
                    onAction: handleEdit,
                  },
                  {
                    content: "Delete",
                    icon: DeleteIcon,
                    destructive: true,
                    onAction: handleDelete,
                  },
                ]}
              />
            </Popover>
            <GlobalButton
              title="Save"
              isLoading={false}
              onClick={() => console.log("Save product")}
            />
          </div>
        </div>
      </Card>

      {/* Product Details Tabs */}
      <Card>
        <div className="p-4">
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            containeClass="flex gap-2 mb-4"
          />
          <div className="mt-4">
            {tabs.map((tab) =>
              tab.value === activeTab ? (
                <tab.component key={tab.value} product={draftProduct} />
              ) : null,
            )}
          </div>
        </div>
      </Card>
    </BlockStack>
  );
}
