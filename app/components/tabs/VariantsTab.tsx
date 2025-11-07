/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Badge,
  BlockStack,
  Box,
  Button,
  InlineStack,
  Text,
} from "@shopify/polaris";
import { EditIcon } from "@shopify/polaris-icons";
import type { DraftProduct } from "../../data/draftProducts";

interface VariantsTabProps {
  product: DraftProduct;
}

export function VariantsTab({ product }: VariantsTabProps) {
  // const [selectedVariants, setSelectedVariants] = useState<string[]>([]);
  // const [allSelected, setAllSelected] = useState(false);

  // const handleSelectAll = (checked: boolean) => {
  //   setAllSelected(checked);
  //   if (checked) {
  //     setSelectedVariants(product.variants.map((v: any) => v.id));
  //   } else {
  //     setSelectedVariants([]);
  //   }
  // };

  // const handleSelectVariant = (variantId: string) => {
  //   if (selectedVariants.includes(variantId)) {
  //     setSelectedVariants(selectedVariants.filter((id) => id !== variantId));
  //     setAllSelected(false);
  //   } else {
  //     const newSelected = [...selectedVariants, variantId];
  //     setSelectedVariants(newSelected);
  //     if (newSelected.length === product.variants.length) {
  //       setAllSelected(true);
  //     }
  //   }
  // };

  return (
    <BlockStack gap="400">
      {/* Header */}
      {/* <InlineStack align="space-between" blockAlign="center">
        <InlineStack gap="200" blockAlign="center"> */}
      {/* <Checkbox label="" checked={allSelected} onChange={handleSelectAll} />
          <Text as="p" variant="bodyMd">
            {selectedVariants.length} Variants Selected:
          </Text> */}
      {/* <Button
            icon={EditIcon}
            onClick={() => {
              window.open(
                `${PLATFORM_URL}${PRODUCTS_QUICK_EDIT}?productId=${product?.id}&currentTab=variants`,
                "_blank",
                "noopener,noreferrer",
              );
            }}
            variant="plain"
            tone="critical"
          >
            Edit Variations Options
          </Button>
          <Icon source={QuestionCircleIcon} tone="subdued" />
        </InlineStack>
      </InlineStack> */}

      {/* Variants List */}
      <BlockStack gap="300">
        {product.variants.map((variant: any) => (
          <Box
            key={variant.id}
            padding="300"
            background="bg-surface-secondary"
            borderRadius="200"
          >
            <InlineStack align="space-between" blockAlign="center">
              <InlineStack gap="300" blockAlign="center">
                {/* Checkbox */}
                {/* <Checkbox
                  label=""
                  checked={selectedVariants.includes(variant.id)}
                  onChange={() => handleSelectVariant(variant.id)}
                /> */}

                {/* Variant Image */}
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src={variant.image}
                    // alt={variant.color}
                    // style={{
                    //   width: "100%",
                    //   height: "100%",
                    //   objectFit: "cover",
                    //   borderRadius: "4px",
                    // }}
                  />
                </div>

                {/* Variant Info */}
                <BlockStack gap="100">
                  <Text as="p" variant="bodyMd" fontWeight="semibold">
                    Color: {variant.color} ({variant.colorCode})
                  </Text>
                  <InlineStack gap="200" wrap={false}>
                    <Badge
                      tone={
                        variant.status === "In Stock" ? "success" : "critical"
                      }
                    >
                      {variant.status}
                    </Badge>
                    <Text as="span" variant="bodySm" tone="subdued">
                      Buy ID: {variant.buyId}
                    </Text>
                    <Text as="span" variant="bodySm" tone="subdued">
                      Price: {variant.price}
                    </Text>
                  </InlineStack>
                </BlockStack>
              </InlineStack>

              {/* Actions */}
              <InlineStack gap="100">
                <Button
                  icon={EditIcon}
                  variant="plain"
                  onClick={() => {
                    window.open(
                      `${PLATFORM_URL}${PRODUCTS_QUICK_EDIT}?productId=${product?.id}&currentTab=variants`,
                      "_blank",
                      "noopener,noreferrer",
                    );
                  }}
                >
                  Edit
                </Button>
              </InlineStack>
            </InlineStack>
          </Box>
        ))}
      </BlockStack>
    </BlockStack>
  );
}

// Import the missing icon
import { PRODUCTS_QUICK_EDIT } from "app/api/ApiEndpoints";
import { PLATFORM_URL } from "app/utils/constants";
import Image from "../Image";
