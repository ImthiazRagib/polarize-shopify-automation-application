/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  BlockStack,
  Icon,
  InlineStack,
  Select,
  Tag,
  Text,
  TextField,
} from "@shopify/polaris";
import { QuestionCircleIcon } from "@shopify/polaris-icons";
import { useState } from "react";
import type { DraftProduct } from "../../data/draftProducts";
import GlobalSwitch from "../ui/GlobalSwitch";

interface ProductTabProps {
  product: DraftProduct;
}

export function ProductTab({ product }: any) {
  const [title, setTitle] = useState(product.title);
  // const [collections, setCollections] = useState<string[]>(product.collections);
  const [tags, setTags] = useState<string[]>(product.tags);
  const [shippingMethod, setShippingMethod] = useState(product.shippingMethod);
  const [brand, setBrand] = useState(product.brand);

  const [isChecked, setIsChecked] = useState({
    stockMonitoring: product.monitoring["stockMonitoring"],
    priceMonitoring: product.priceMonitoring,
    autoOrder: product.autoOrder,
  });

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
            // prefix={<Icon source={QuestionCircleIcon} tone="subdued" />}
          />
        </div>
      </div>

      <div className="flex gap-3 w-full">
        {/* Tags */}
        <div className="w-full">
          <div className="flex justify-start">
            <Text as="p" variant="bodyMd" fontWeight="medium">
              Tags
            </Text>
            <div>
              <Icon source={QuestionCircleIcon} tone="subdued" />
            </div>
          </div>
          <div style={{ marginTop: "8px" }}>
            <TextField
              label=""
              value=""
              placeholder="Select Tags"
              autoComplete="off"
              // prefix={<Icon source={QuestionCircleIcon} tone="subdued" />}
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
        <div className="w-full">
          {/* Shipping Methods */}
          <div style={{ flex: 1 }}>
            <div className="flex ">
              <Text as="p" variant="bodyMd" fontWeight="medium">
                Shipping Methods
              </Text>
              <div>
                <Icon source={QuestionCircleIcon} tone="subdued" />
              </div>
            </div>
            <div style={{ marginTop: "8px" }}>
              <Select
                label=""
                options={shippingOptions}
                value={shippingMethod}
                onChange={setShippingMethod}
              />
            </div>
          </div>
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

      {/* Monitoring Section */}
      <div>
        <Text as="p" variant="bodyMd" fontWeight="medium">
          Monitoring
        </Text>
        <div style={{ marginTop: "12px" }}>
          <BlockStack gap="300">
            <InlineStack gap="100" blockAlign="center">
              <GlobalSwitch
                id="1"
                checked={isChecked.stockMonitoring}
                label="Stock Monitoring"
                onChange={() =>
                  setIsChecked({
                    ...isChecked,
                    stockMonitoring: !isChecked.stockMonitoring,
                  })
                }
                labelDirection="right"
              />
            </InlineStack>

            <InlineStack gap="100" blockAlign="center">
              <GlobalSwitch
                id="1"
                checked={isChecked.priceMonitoring}
                label="Price Monitoring"
                onChange={() =>
                  setIsChecked({
                    ...isChecked,
                    priceMonitoring: !isChecked.priceMonitoring,
                  })
                }
                labelDirection="right"
              />
            </InlineStack>

            <InlineStack gap="100" blockAlign="center">
              {/* <Checkbox
                label={
                  <InlineStack gap="100" blockAlign="center">
                    <Text as="span">Auto Order</Text>
                    <Icon source={QuestionCircleIcon} tone="subdued" />
                  </InlineStack>
                }
                checked={autoOrder}
                onChange={setAutoOrder}
              /> */}
              <GlobalSwitch
                id="1"
                checked={isChecked.autoOrder}
                label="Auto Order"
                onChange={() =>
                  setIsChecked({
                    ...isChecked,
                    autoOrder: !isChecked.autoOrder,
                  })
                }
                labelDirection="right"
              />
            </InlineStack>
          </BlockStack>
        </div>
      </div>
    </BlockStack>
  );
}
