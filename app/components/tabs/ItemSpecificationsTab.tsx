import { useState } from "react";
import {
  BlockStack,
  InlineStack,
  Text,
  Button,
  TextField,
  Icon,
  Box,
} from "@shopify/polaris";
import { PlusCircleIcon, EditIcon, DeleteIcon } from "@shopify/polaris-icons";
import type { DraftProduct, ItemSpecification } from "../../data/draftProducts";

interface ItemSpecificationsTabProps {
  product: DraftProduct;
}

export function ItemSpecificationsTab({ product }: ItemSpecificationsTabProps) {
  const [specifications, setSpecifications] = useState<ItemSpecification[]>(
    product.itemSpecifications
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editKey, setEditKey] = useState("");
  const [editValue, setEditValue] = useState("");

  const handleEdit = (spec: ItemSpecification) => {
    setEditingId(spec.id);
    setEditKey(spec.key);
    setEditValue(spec.value);
  };

  const handleSave = () => {
    if (editingId) {
      setSpecifications(
        specifications.map((spec) =>
          spec.id === editingId
            ? { ...spec, key: editKey, value: editValue }
            : spec
        )
      );
      setEditingId(null);
      setEditKey("");
      setEditValue("");
    }
  };

  const handleDelete = (id: string) => {
    setSpecifications(specifications.filter((spec) => spec.id !== id));
  };

  const handleAdd = () => {
    const newSpec: ItemSpecification = {
      id: `spec-${Date.now()}`,
      key: "new_key",
      value: "New Value",
    };
    setSpecifications([...specifications, newSpec]);
  };

  return (
    <BlockStack gap="400">
      {/* Header */}
      <InlineStack align="space-between">
        <InlineStack gap="200">
          <Button icon={PlusCircleIcon} onClick={handleAdd}>
            Add Item Specification
          </Button>
          <Button icon={EditIcon} variant="plain">
            Edit All Item Specifications
          </Button>
        </InlineStack>
      </InlineStack>

      {/* Specifications List */}
      <BlockStack gap="200">
        {specifications.map((spec) => (
          <Box
            key={spec.id}
            padding="300"
            background="bg-surface-secondary"
            borderRadius="200"
          >
            {editingId === spec.id ? (
              // Edit Mode
              <InlineStack gap="300" align="space-between" blockAlign="center">
                <div style={{ flex: 1 }}>
                  <TextField
                    label=""
                    value={editKey}
                    onChange={setEditKey}
                    autoComplete="off"
                  />
                </div>
                <div style={{ flex: 2 }}>
                  <TextField
                    label=""
                    value={editValue}
                    onChange={setEditValue}
                    autoComplete="off"
                  />
                </div>
                <InlineStack gap="100">
                  <Button size="slim" onClick={handleSave}>
                    Save
                  </Button>
                  <Button
                    size="slim"
                    onClick={() => setEditingId(null)}
                    variant="plain"
                  >
                    Cancel
                  </Button>
                </InlineStack>
              </InlineStack>
            ) : (
              // View Mode
              <InlineStack gap="300" align="space-between" blockAlign="center">
                <div style={{ flex: 1 }}>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    {spec.key}
                  </Text>
                </div>
                <div style={{ flex: 2 }}>
                  <Text as="p" variant="bodyMd">
                    {spec.value}
                  </Text>
                </div>
                <InlineStack gap="100">
                  <Button
                    icon={EditIcon}
                    variant="plain"
                    onClick={() => handleEdit(spec)}
                  />
                  <Button
                    icon={DeleteIcon}
                    variant="plain"
                    tone="critical"
                    onClick={() => handleDelete(spec.id)}
                  />
                </InlineStack>
              </InlineStack>
            )}
          </Box>
        ))}
      </BlockStack>
    </BlockStack>
  );
}
