/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import {
  // Checkbox,
  Text,
  Button,
  Icon,
  Collapsible,
  InlineStack,
  BlockStack,
  Box,
  Card,
  Link,
} from "@shopify/polaris";
import {
  ChevronRightIcon,
  ChevronDownIcon,
  ExternalIcon,
  MenuHorizontalIcon,
} from "@shopify/polaris-icons";
import type { DraftProduct } from "../data/draftProducts";
import { ProductTab } from "./tabs/ProductTab";
import { DescriptionTab } from "./tabs/DescriptionTab";
import { VariantsTab } from "./tabs/VariantsTab";
import { ImagesTab } from "./tabs/ImagesTab";
import { ItemSpecificationsTab } from "./tabs/ItemSpecificationsTab";
import GlobalButton from "./ui/GlobalButton";
import Checkbox from "./Checkbox";
import Tabs from "./Tabs";

interface DraftProductRowProps {
  product: any; // API data structure
  selected: boolean;
  onSelect: (id: string) => void;
}

export function DraftProductRow({
  product,
  selected,
  onSelect,
}: DraftProductRowProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState("product");

  // Map API data to DraftProduct format for tabs
  const mappedProduct: DraftProduct = {
    id: product._id || product.id || "",
    title: product.originalTitle || product.title || "",
    image: product.mainImage?.url || product.image || "",
    destination:
      typeof product.destination === "string"
        ? product.destination
        : product.store?.name || product.destination?.name || "Unknown",
    supplier:
      typeof product.supplier === "string"
        ? product.supplier
        : product.userSupplier?.name || product.supplier?.name || "Unknown",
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
    autoOrder: product.monitoring?.includes("AUTO_ORDER") || false,
    description:
      product?.details?.description?.content || product.description || "",
    variants: product.variants || [],
    images: product.images || [],
    itemSpecifications: product?.details?.specification || [],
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
      count: mappedProduct.variantCount,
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

  const handleToggle = () => {
    setExpanded(!expanded);
  };

  return (
    <Box padding="400" borderBlockEndWidth="025" borderColor="border">
      <div className="flex gap-2 w-full justify-start align-middle items-center">
        {/* Checkbox */}
        <div>
          <Checkbox
            // label=""
            checked={selected}
            onChange={() => onSelect(product._id || product.id)}
          />
        </div>

        {/* Expand/Collapse Icon */}
        <Link
          onClick={handleToggle}
          // style={{ cursor: "pointer", paddingTop: "4px" }}
        >
          <Icon
            source={expanded ? ChevronDownIcon : ChevronRightIcon}
            tone="base"
          />
        </Link>

        {/* Product Image */}
        <div className="w-12 h-12 shrink-0">
          <img
            src={mappedProduct.image}
            alt={mappedProduct.title}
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
          <BlockStack gap="200">
            <Text as="h3" variant="bodyMd" fontWeight="semibold">
              {mappedProduct.title}
            </Text>
            <InlineStack gap="200" wrap={false}>
              <Text as="span" variant="bodySm" tone="subdued">
                Destination:
              </Text>
              <InlineStack gap="100" align="center">
                <Icon source={ExternalIcon} tone="base" />
                <Text as="span" variant="bodySm">
                  {mappedProduct.destination}
                </Text>
              </InlineStack>
              <div
                style={{
                  width: "1px",
                  height: "16px",
                  backgroundColor: "#e1e3e5",
                }}
              />
              <Text as="span" variant="bodySm" tone="subdued">
                Supplier: {mappedProduct.supplier}
              </Text>
              <div
                style={{
                  width: "1px",
                  height: "16px",
                  backgroundColor: "#e1e3e5",
                }}
              />
              <Text as="span" variant="bodySm" tone="subdued">
                Variants: {mappedProduct.variantCount}
              </Text>
              <a
                href={mappedProduct.sourceProductUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#2c6ecb", textDecoration: "none" }}
              >
                <Text as="span" variant="bodySm">
                  View Source Product
                </Text>
              </a>
            </InlineStack>
          </BlockStack>
        </div>

        {/* Action Buttons */}
        <InlineStack gap="200">
          <Button
            icon={ExternalIcon}
            variant="plain"
            onClick={() =>
              window.open(mappedProduct.sourceProductUrl, "_blank")
            }
          />
          <Button icon={MenuHorizontalIcon} variant="plain" />
          {!expanded && (
            <GlobalButton title="Import" onClick={() => console.log("as")} />
          )}
        </InlineStack>
      </div>

      {/* Collapsible Content */}
      <Collapsible
        open={expanded}
        id={`product-${product._id || product.id}`}
        transition={{ duration: "200ms", timingFunction: "ease-in-out" }}
      >
        <div style={{ marginTop: "16px" }}>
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
                    <tab.component key={tab.value} product={mappedProduct} />
                  ) : null,
                )}
              </div>
            </div>
          </Card>

          {/* Action Buttons in Expanded State */}
          <div style={{ marginTop: "16px", textAlign: "right" }}>
            <InlineStack gap="200" align="end">
              <GlobalButton
                title="Save"
                onClick={() => console.log("as")}
                classNames="bg-white border border-gray-200 !text-black shadow-sm"
              />

              <GlobalButton
                title="Save & Import"
                onClick={() => console.log("as")}
              />
            </InlineStack>
          </div>
        </div>
      </Collapsible>
    </Box>
  );
}
