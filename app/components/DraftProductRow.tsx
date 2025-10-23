import { useState } from "react";
import {
  Checkbox,
  Text,
  Badge,
  Button,
  Icon,
  Collapsible,
  Tabs,
  InlineStack,
  BlockStack,
  Box,
  Card,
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

interface DraftProductRowProps {
  product: DraftProduct;
  selected: boolean;
  onSelect: (id: string) => void;
}

export function DraftProductRow({
  product,
  selected,
  onSelect,
}: DraftProductRowProps) {
  const [expanded, setExpanded] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);

  const tabs = [
    {
      id: "product",
      content: "Product",
      panelID: "product-panel",
    },
    {
      id: "description",
      content: "Description",
      panelID: "description-panel",
    },
    {
      id: "variants",
      content: "Variants",
      badge: product.variantCount.toString(),
      panelID: "variants-panel",
    },
    {
      id: "images",
      content: "Images",
      panelID: "images-panel",
    },
    {
      id: "item-specifications",
      content: "Item Specifications",
      panelID: "item-specifications-panel",
    },
  ];

  const handleToggle = () => {
    setExpanded(!expanded);
  };

  return (
    <Box padding="400" borderBlockEndWidth="025" borderColor="border">
      <InlineStack gap="400" align="start" blockAlign="start">
        {/* Checkbox */}
        <div style={{ paddingTop: "4px" }}>
          <Checkbox
            label=""
            checked={selected}
            onChange={() => onSelect(product.id)}
          />
        </div>

        {/* Expand/Collapse Icon */}
        <div
          onClick={handleToggle}
          style={{ cursor: "pointer", paddingTop: "4px" }}
        >
          <Icon
            source={expanded ? ChevronDownIcon : ChevronRightIcon}
            tone="base"
          />
        </div>

        {/* Product Image */}
        <div style={{ width: "48px", height: "48px", flexShrink: 0 }}>
          <img
            src={product.image}
            alt={product.title}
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
              {product.title}
            </Text>
            <InlineStack gap="200" wrap={false}>
              <Text as="span" variant="bodySm" tone="subdued">
                Destination:
              </Text>
              <InlineStack gap="100" align="center">
                <Icon source={ExternalIcon} tone="base" />
                <Text as="span" variant="bodySm">
                  {product.destination}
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
          </BlockStack>
        </div>

        {/* Action Buttons */}
        <InlineStack gap="200">
          <Button
            icon={ExternalIcon}
            variant="plain"
            onClick={() => window.open(product.sourceProductUrl, "_blank")}
          />
          <Button icon={MenuHorizontalIcon} variant="plain" />
          {!expanded && <Button variant="primary">Import</Button>}
        </InlineStack>
      </InlineStack>

      {/* Collapsible Content */}
      <Collapsible
        open={expanded}
        id={`product-${product.id}`}
        transition={{ duration: "200ms", timingFunction: "ease-in-out" }}
      >
        <div style={{ marginTop: "16px" }}>
          <Card>
            <Tabs tabs={tabs} selected={selectedTab} onSelect={setSelectedTab}>
              <Box padding="400">
                {selectedTab === 0 && <ProductTab product={product} />}
                {selectedTab === 1 && <DescriptionTab product={product} />}
                {selectedTab === 2 && <VariantsTab product={product} />}
                {selectedTab === 3 && <ImagesTab product={product} />}
                {selectedTab === 4 && (
                  <ItemSpecificationsTab product={product} />
                )}
              </Box>
            </Tabs>
          </Card>

          {/* Action Buttons in Expanded State */}
          <div style={{ marginTop: "16px", textAlign: "right" }}>
            <InlineStack gap="200" align="end">
              <Button>Save</Button>
              <Button variant="primary">Save & Import</Button>
            </InlineStack>
          </div>
        </div>
      </Collapsible>
    </Box>
  );
}
