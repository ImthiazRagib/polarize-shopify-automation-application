import { useState } from "react";
import {
  TextField,
  Select,
  Checkbox,
  BlockStack,
  InlineStack,
  Text,
  Icon,
  Tag,
} from "@shopify/polaris";
import { QuestionCircleIcon } from "@shopify/polaris-icons";
import type { DraftProduct } from "../../data/draftProducts";

interface ProductTabProps {
  product: DraftProduct;
}

export function ProductTab({ product }: ProductTabProps) {
  const [title, setTitle] = useState(product.title);
  const [collections, setCollections] = useState<string[]>(
    product.collections
  );
  const [tags, setTags] = useState<string[]>(product.tags);
  const [shippingMethod, setShippingMethod] = useState(
    product.shippingMethod
  );
  const [brand, setBrand] = useState(product.brand);
  const [stockMonitoring, setStockMonitoring] = useState(
    product.stockMonitoring
  );
  const [priceMonitoring, setPriceMonitoring] = useState(
    product.priceMonitoring
  );
  const [autoOrder, setAutoOrder] = useState(product.autoOrder);

  const shippingOptions = [
    { label: "Cheapest With Tracking", value: "Cheapest With Tracking" },
    { label: "Fastest Shipping", value: "Fastest Shipping" },
    { label: "Standard Shipping", value: "Standard Shipping" },
  ];

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <BlockStack gap="400">
      {/* Title */}
      <TextField
        label={
          <InlineStack gap="100" blockAlign="center">
            <Text as="span" variant="bodyMd">
              Title
            </Text>
            <Icon source={QuestionCircleIcon} tone="subdued" />
          </InlineStack>
        }
        value={title}
        onChange={setTitle}
        autoComplete="off"
        maxLength={255}
        showCharacterCount
      />

      {/* Collections */}
      <div>
        <Text as="p" variant="bodyMd" fontWeight="medium">
          Collections
        </Text>
        <div style={{ marginTop: "8px" }}>
          <TextField
            label=""
            value=""
            placeholder="Select Collections"
            autoComplete="off"
            prefix={<Icon source={QuestionCircleIcon} tone="subdued" />}
          />
        </div>
      </div>

      {/* Tags */}
      <div>
        <InlineStack gap="400" blockAlign="center">
          <Text as="p" variant="bodyMd" fontWeight="medium">
            Tags
          </Text>
          <Icon source={QuestionCircleIcon} tone="subdued" />
        </InlineStack>
        <div style={{ marginTop: "8px" }}>
          <TextField
            label=""
            value=""
            placeholder="Select Tags"
            autoComplete="off"
            prefix={<Icon source={QuestionCircleIcon} tone="subdued" />}
          />
          {tags.length > 0 && (
            <div style={{ marginTop: "8px" }}>
              <InlineStack gap="100" wrap>
                {tags.map((tag) => (
                  <Tag key={tag} onRemove={() => handleRemoveTag(tag)}>
                    {tag}
                  </Tag>
                ))}
              </InlineStack>
            </div>
          )}
        </div>
      </div>

      {/* Shipping Methods and Brand - Side by Side */}
      <InlineStack gap="400" align="start">
        {/* Shipping Methods */}
        <div style={{ flex: 1 }}>
          <InlineStack gap="100" blockAlign="center">
            <Text as="p" variant="bodyMd" fontWeight="medium">
              Shipping Methods
            </Text>
            <Icon source={QuestionCircleIcon} tone="subdued" />
          </InlineStack>
          <div style={{ marginTop: "8px" }}>
            <Select
              label=""
              options={shippingOptions}
              value={shippingMethod}
              onChange={setShippingMethod}
            />
          </div>
        </div>

        {/* Brand */}
        <div style={{ flex: 1 }}>
          <Text as="p" variant="bodyMd" fontWeight="medium">
            Brand
          </Text>
          <div style={{ marginTop: "8px" }}>
            <TextField
              label=""
              value={brand}
              onChange={setBrand}
              placeholder="Enter Brand"
              autoComplete="off"
            />
          </div>
        </div>
      </InlineStack>

      {/* Monitoring Section */}
      <div>
        <Text as="p" variant="bodyMd" fontWeight="medium">
          Monitoring
        </Text>
        <div style={{ marginTop: "12px" }}>
          <BlockStack gap="300">
            <InlineStack gap="100" blockAlign="center">
              <Checkbox
                label={
                  <InlineStack gap="100" blockAlign="center">
                    <Text as="span">Stock Monitoring</Text>
                    <Icon source={QuestionCircleIcon} tone="subdued" />
                  </InlineStack>
                }
                checked={stockMonitoring}
                onChange={setStockMonitoring}
              />
            </InlineStack>

            <InlineStack gap="100" blockAlign="center">
              <Checkbox
                label={
                  <InlineStack gap="100" blockAlign="center">
                    <Text as="span">Price Monitoring</Text>
                    <Icon source={QuestionCircleIcon} tone="subdued" />
                  </InlineStack>
                }
                checked={priceMonitoring}
                onChange={setPriceMonitoring}
              />
            </InlineStack>

            <InlineStack gap="100" blockAlign="center">
              <Checkbox
                label={
                  <InlineStack gap="100" blockAlign="center">
                    <Text as="span">Auto Order</Text>
                    <Icon source={QuestionCircleIcon} tone="subdued" />
                  </InlineStack>
                }
                checked={autoOrder}
                onChange={setAutoOrder}
              />
            </InlineStack>
          </BlockStack>
        </div>
      </div>
    </BlockStack>
  );
}
