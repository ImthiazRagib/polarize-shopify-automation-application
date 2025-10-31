// ====================================================================
// COMMENTED OUT ORIGINAL CODE - API INTEGRATED VERSION
// ====================================================================
/*
import { useState, useEffect, useCallback } from "react";
import {
  Page,
  Card,
  DataTable,
  Badge,
  Text,
  Spinner,
  Banner,
  EmptyState,
  TextField,
  InlineStack,
  BlockStack,
  Pagination,
  Icon,
} from "@shopify/polaris";
import {
  DeleteIcon,
  MenuVerticalIcon,
  SearchIcon,
} from "@shopify/polaris-icons";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { ProtectedRoute } from "app/components/auth";
import { getProducts, type ProductsResponse } from "app/services/products.api";
import type { HeadersFunction } from "react-router";
import { useRouteError } from "react-router";
import Image from "app/components/Image";
import { truncateString } from "app/utils/helper";
import moment from "moment";
import { NoteAddIcon } from "@shopify/polaris-icons";

export default function Products() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [products, setProducts] = useState<ProductsResponse | null>(null);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    search: "",
    sortBy: "published.createdAt",
    sortOrder: -1 as -1 | 1,
  });
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 500);
    return () => clearTimeout(timer);
  }, [filters.search]);

  // Fetch products when filters change
  const loadProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await getProducts({
        ...filters,
        search: debouncedSearch || undefined,
      });
      setProducts(response);
    } catch (err: unknown) {
      console.error("Failed to fetch products:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load products. Please try again.",
      );
      setProducts(null);
    } finally {
      setIsLoading(false);
    }
  }, [filters.page, debouncedSearch]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Handlers
  const handleSearchChange = (value: string) => {
    setFilters((prev) => ({ ...prev, search: value, page: 1 }));
  };

  const handlePageChange = (direction: "previous" | "next") => {
    setFilters((prev) => ({
      ...prev,
      page: direction === "next" ? prev.page + 1 : prev.page - 1,
    }));
  };

  // Convert products to table rows
  const rows =
    products?.data?.list?.map((product) => [
      <div key={product._id} className="flex gap-2 items-center">
        <Image src={product.mainImage?.url} title={product.title} />

        <span className="flex font-bold">
          {truncateString(product.title, 50)}
        </span>
      </div>,
      <div key={product._id} className="flex gap-2 items-center align-middle">
        {moment("2025-10-21").format("MMM DD, YYYY")}
      </div>,
      <div key={product._id} className="flex gap-2">
        <div>
          <NoteAddIcon className="w-5 h-5" />
        </div>
        <div>
          <DeleteIcon className="w-5 h-5" />
        </div>
        <div>
          <MenuVerticalIcon className="w-5 h-5" />
        </div>
      </div>,
      <div key={product._id}>
        <span className="bg-[#b4fed2] px-2 py-1 rounded-md ">1</span>
      </div>,
      <div key={product._id}>
        <div>Buy: </div>
      </div>,
      product.status ? (
        <Badge tone={product.status === "ACTIVE" ? "success" : "info"}>
          {product.status}
        </Badge>
      ) : (
        "—"
      ),
      product.price ? `$${product.price.toFixed(2)}` : "—",
      product.published?.createdAt
        ? new Date(product.published.createdAt).toLocaleDateString()
        : "—",
    ]) || [];

  const hasProducts = (products?.data?.list?.length || 0) > 0;
  const totalProducts = products?.data?.list?.length || 0;
  const totalPages = products?.data?.totalPages || 1;

  return (
    <ProtectedRoute>
      <Page
        fullWidth
        title="Products"
        subtitle={`${totalProducts} products`}
        primaryAction={{
          content: "Refresh",
          onAction: loadProducts,
          loading: isLoading,
        }}
      >
        <BlockStack gap="400">
          <div className="flex ">
            <TextField
              label=""
              value={filters.search}
              onChange={handleSearchChange}
              placeholder="Search products..."
              prefix={<Icon source={SearchIcon} />}
              clearButton
              onClearButtonClick={() => handleSearchChange("")}
              autoComplete="off"
            />
          </div>

          {error && (
            <Banner tone="critical" onDismiss={() => setError(null)}>
              <p>{error}</p>
            </Banner>
          )}

          {isLoading && (
            <Card>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "48px",
                }}
              >
                <BlockStack gap="200" inlineAlign="center">
                  <Spinner size="large" />
                  <Text as="p" variant="bodyMd" tone="subdued">
                    Loading products...
                  </Text>
                </BlockStack>
              </div>
            </Card>
          )}

          {!isLoading && !hasProducts && !error && (
            <Card>
              <EmptyState
                heading={
                  filters.search ? "No products found" : "No products available"
                }
                image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
              >
                <p>
                  {filters.search
                    ? `No products match your search "${filters.search}". Try adjusting your search terms.`
                    : "There are no products available at the moment."}
                </p>
              </EmptyState>
            </Card>
          )}

          {!isLoading && hasProducts && (
            <Card padding="0">
              <DataTable
                columnContentTypes={[
                  "text",
                  "text",
                  "text",
                  "text",
                  "text",
                  "numeric",
                  "text",
                ]}
                headings={[
                  "Product",
                  "Uploaded",
                  "Actions",
                  "Availability",
                  "Price",
                  "Status",
                  "Price",
                  "Published",
                ]}
                rows={rows}
                hoverable
                fixedFirstColumns={2}
              />
            </Card>
          )}

          {!isLoading && hasProducts && (
            <Card>
              <InlineStack align="space-between" blockAlign="center">
                <Pagination
                  hasPrevious={filters.page > 1}
                  onPrevious={() => handlePageChange("previous")}
                  hasNext={filters.page < totalPages}
                  onNext={() => handlePageChange("next")}
                  label={
                    <Text as="span" variant="bodySm">
                      Page {filters.page} of {totalPages}
                    </Text>
                  }
                />
                <Text as="span" variant="bodySm" tone="subdued">
                  Showing {(filters.page - 1) * filters.limit + 1} -{" "}
                  {Math.min(filters.page * filters.limit, totalProducts)} of{" "}
                  {totalProducts}
                </Text>
              </InlineStack>
            </Card>
          )}
        </BlockStack>
      </Page>
    </ProtectedRoute>
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
*/

// ====================================================================
// NEW CODE - REPLICATING THE IMAGE PROVIDED
// ====================================================================

import { useState } from "react";
import {
  Page,
  DataTable,
  Badge,
  Button,
  InlineStack,
  BlockStack,
  Text,
  Icon,
  Tooltip,
  Popover,
  TextField,
} from "@shopify/polaris";
import { MenuVerticalIcon, ClipboardIcon } from "@shopify/polaris-icons";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { ProtectedRoute } from "app/components/auth";
import type { HeadersFunction } from "react-router";
import { useRouteError } from "react-router";

// Dummy product data matching the image structure
const dummyProducts = [
  {
    id: 1,
    name: "Dog Bed Cat Bed Pet Beds with Thickened PP Cotton Dog Cave Bed and Sofasuitable for Small Puppy Cat Bed",
    displayName:
      "Dog Bed Cat Bed Pet Beds with Thickened PP Cotton Dog Cave...",
    image: "https://picsum.photos/seed/dog-bed/100/100",
    uploaded: "Oct 21, 2025",
    available: 1,
    onHold: 0,
    outOfStock: 0,
    totalVariations: 1,
    outOfStockDays: "-",
    buyPrice: "$10.54 - $19.54",
    sellPrice: "$13.35 - $13.35",
    profit: "$2.41 - $2.41",
    buyItemId: "325689060624...",
    sellItemId: "8217275717035",
    sold: 0,
    daysWithoutSale: 9,
    asin: "-",
    tags: ["Home & Garden", "Pet Supplies", "Beds"],
    note: "",
  },
  {
    id: 2,
    name: "Smart Fitness Tracker Watch for Android/iOS - IP68 Waterproof Smart Band with Heart Rate Monitor",
    displayName:
      "Smart Fitness Tracker Watch for Android/iOS - IP68 Waterproof...",
    image: "https://picsum.photos/seed/fitness-watch/100/100",
    uploaded: "Oct 21, 2025",
    available: 1,
    onHold: 0,
    outOfStock: 0,
    totalVariations: 1,
    outOfStockDays: "-",
    buyPrice: "$15.50 - $15.50",
    sellPrice: "$19.48 - $19.48",
    profit: "$3.4 - $3.4",
    buyItemId: "8GB3XCPM26N",
    sellItemId: "8217247187131",
    sold: 0,
    daysWithoutSale: 9,
    asin: "-",
    tags: ["Sports & Outdoors", "Fitness", "Wearable Tech", "Smartwatch"],
    note: "",
  },
  {
    id: 3,
    name: "Steel Mace Bell for Strength Training - Suitable Full Body Workout Equipment",
    displayName:
      "Steel Mace Bell for Strength Training - Suitable Full Body...",
    image: "https://picsum.photos/seed/mace-bell/100/100",
    uploaded: "Oct 21, 2025",
    available: 1,
    onHold: 0,
    outOfStock: 0,
    totalVariations: 1,
    outOfStockDays: "-",
    buyPrice: "$52.56 - $52.56",
    sellPrice: "$65.33 - $65.33",
    profit: "$10.81 - $10.81",
    buyItemId: "8DY7ZSMRBY",
    sellItemId: "8217247125595",
    sold: 0,
    daysWithoutSale: 9,
    asin: "-",
    tags: [
      "Sports & Outdoors",
      "Fitness Equipment",
      "Strength Training",
      "Gym",
      "Workout",
    ],
    note: "",
  },
  {
    id: 4,
    name: "Wireless Bluetooth Earbuds with Charging Case - Noise Cancelling Headphones",
    displayName:
      "Wireless Bluetooth Earbuds with Charging Case - Noise Cancelling...",
    image: "https://picsum.photos/seed/earbuds/100/100",
    uploaded: "Oct 22, 2025",
    available: 1,
    onHold: 0,
    outOfStock: 0,
    totalVariations: 1,
    outOfStockDays: "-",
    buyPrice: "$24.99 - $24.99",
    sellPrice: "$34.99 - $34.99",
    profit: "$8.50 - $8.50",
    buyItemId: "9AB4DEFG78H",
    sellItemId: "8217247198765",
    sold: 2,
    daysWithoutSale: 5,
    asin: "-",
    tags: [
      "Electronics",
      "Audio",
      "Headphones",
      "Bluetooth",
      "Wireless",
      "Noise Cancelling",
    ],
    note: "",
  },
  {
    id: 5,
    name: "Stainless Steel Water Bottle - Insulated 32oz Leak Proof Thermos",
    displayName: "Stainless Steel Water Bottle - Insulated 32oz Leak Proof...",
    image: "https://picsum.photos/seed/water-bottle/100/100",
    uploaded: "Oct 22, 2025",
    available: 1,
    onHold: 0,
    outOfStock: 0,
    totalVariations: 1,
    outOfStockDays: "-",
    buyPrice: "$12.99 - $12.99",
    sellPrice: "$19.99 - $19.99",
    profit: "$5.80 - $5.80",
    buyItemId: "7CD8WXYZ12K",
    sellItemId: "8217247234567",
    sold: 5,
    daysWithoutSale: 3,
    asin: "-",
    tags: ["Sports & Outdoors", "Hydration", "Drinkware"],
    note: "",
  },
  {
    id: 6,
    name: "Yoga Mat Non-Slip Exercise Fitness Mat with Carrying Strap",
    displayName:
      "Yoga Mat Non-Slip Exercise Fitness Mat with Carrying Strap...",
    image: "https://picsum.photos/seed/yoga-mat/100/100",
    uploaded: "Oct 23, 2025",
    available: 1,
    onHold: 0,
    outOfStock: 0,
    totalVariations: 1,
    outOfStockDays: "-",
    buyPrice: "$18.75 - $18.75",
    sellPrice: "$29.99 - $29.99",
    profit: "$9.24 - $9.24",
    buyItemId: "6EF9GHIJ34L",
    sellItemId: "8217247345678",
    sold: 3,
    daysWithoutSale: 7,
    asin: "-",
    tags: ["Sports & Outdoors", "Yoga", "Fitness", "Exercise Mat"],
    note: "",
  },
  {
    id: 7,
    name: "LED Desk Lamp with USB Charging Port - Adjustable Brightness",
    displayName:
      "LED Desk Lamp with USB Charging Port - Adjustable Brightness...",
    image: "https://picsum.photos/seed/desk-lamp/100/100",
    uploaded: "Oct 23, 2025",
    available: 1,
    onHold: 0,
    outOfStock: 0,
    totalVariations: 1,
    outOfStockDays: "-",
    buyPrice: "$22.50 - $22.50",
    sellPrice: "$32.99 - $32.99",
    profit: "$8.49 - $8.49",
    buyItemId: "5GH0KLMN56P",
    sellItemId: "8217247456789",
    sold: 1,
    daysWithoutSale: 8,
    asin: "-",
    tags: ["Home & Garden", "Lighting", "Desk Accessories", "LED", "Office"],
    note: "",
  },
  {
    id: 8,
    name: "Portable Phone Charger 20000mAh Power Bank Fast Charging",
    displayName: "Portable Phone Charger 20000mAh Power Bank Fast Charging...",
    image: "https://picsum.photos/seed/power-bank/100/100",
    uploaded: "Oct 24, 2025",
    available: 1,
    onHold: 0,
    outOfStock: 0,
    totalVariations: 1,
    outOfStockDays: "-",
    buyPrice: "$28.99 - $28.99",
    sellPrice: "$44.99 - $44.99",
    profit: "$13.00 - $13.00",
    buyItemId: "4IJ1OPQR78S",
    sellItemId: "8217247567890",
    sold: 4,
    daysWithoutSale: 4,
    asin: "-",
    tags: [
      "Electronics",
      "Mobile Accessories",
      "Chargers",
      "Power Bank",
      "Portable",
      "Fast Charging",
      "USB",
    ],
    note: "",
  },
];

export default function Products() {
  // State for managing note popovers and note values
  const [notePopovers, setNotePopovers] = useState<{ [key: number]: boolean }>(
    {},
  );
  const [notes, setNotes] = useState<{ [key: number]: string }>(
    dummyProducts.reduce(
      (acc, product) => {
        acc[product.id] = product.note;
        return acc;
      },
      {} as { [key: number]: string },
    ),
  );

  // Add custom styles for table column widths
  const tableStyles = `
    .Polaris-DataTable__Table {
      table-layout: auto !important;
      width: 100% !important;
    }
    .Polaris-DataTable__Cell {
      white-space: nowrap !important;
      padding: 12px 16px !important;
    }
    .Polaris-DataTable__Cell:first-child {
      min-width: 300px !important;
    }
    .Polaris-DataTable__Cell:nth-child(2) {
      min-width: 180px !important;
    }
    .Polaris-DataTable__Cell:nth-child(3),
    .Polaris-DataTable__Cell:nth-child(4),
    .Polaris-DataTable__Cell:nth-child(5) {
      min-width: 100px !important;
      text-align: center !important;
    }
    .Polaris-DataTable__Cell:nth-child(6) {
      min-width: 140px !important;
    }
    .Polaris-DataTable__Cell:nth-child(7) {
      min-width: 180px !important;
    }
    .Polaris-DataTable__Cell:nth-child(8) {
      min-width: 150px !important;
    }
    .Polaris-DataTable__Cell:nth-child(9) {
      min-width: 200px !important;
    }
    .Polaris-DataTable__Cell:nth-child(10),
    .Polaris-DataTable__Cell:nth-child(11) {
      min-width: 100px !important;
      text-align: center !important;
    }
    .Polaris-DataTable__Cell:nth-child(12) {
      min-width: 100px !important;
    }
    .Polaris-DataTable__Cell:nth-child(13) {
      min-width: 180px !important;
    }
  `;

  // Toggle note popover
  const toggleNotePopover = (productId: number) => {
    setNotePopovers((prev) => ({
      ...prev,
      [productId]: !prev[productId],
    }));
  };

  // Handle note change
  const handleNoteChange = (productId: number, value: string) => {
    setNotes((prev) => ({
      ...prev,
      [productId]: value,
    }));
  };

  // Handle note save
  const handleNoteSave = (productId: number) => {
    console.log(`Saving note for product ${productId}: ${notes[productId]}`);
    toggleNotePopover(productId);
  };

  // Helper function to render status badges
  const renderStatusBadge = (value: number) => {
    if (value === 1) {
      return (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#b4fed2] text-sm font-medium">
          {value}
        </span>
      );
    } else if (value === 0) {
      return (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#ffd79d] text-sm font-medium">
          {value}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#ffc2cc] text-sm font-medium">
        {value}
      </span>
    );
  };

  // Helper function to render ID with copy icon
  const renderIdWithCopy = (id: string, type: "buy" | "sell") => {
    const displayId = id.length > 13 ? `${id.substring(0, 13)}...` : id;
    const color = type === "buy" ? "text-blue-600" : "text-green-600";

    return (
      <div className="flex items-center gap-1">
        <span className={`text-xs ${color}`}>
          {type === "buy" ? "Buy: " : "Sell: "}
        </span>
        <span className={`text-xs ${color} font-medium`}>{displayId}</span>
      </div>
    );
  };

  // Convert products to table rows
  const rows = dummyProducts.map((product) => [
    // Name with image and tooltip
    <div key={`name-${product.id}`} className="flex items-center gap-3">
      <img
        src={product.image}
        alt={product.name}
        className="w-10 h-10 rounded object-cover"
      />
      <Tooltip content={product.name} dismissOnMouseOut>
        <span className="text-sm cursor-pointer font-bold">
          {product.displayName}
        </span>
      </Tooltip>
    </div>,

    // Uploaded date with clipboard popover and menu icon
    <div key={`uploaded-${product.id}`} className="flex items-center gap-2">
      <span className="text-sm">{product.uploaded}</span>
      <Popover
        active={notePopovers[product.id] || false}
        activator={
          <button
            onClick={() => toggleNotePopover(product.id)}
            className="cursor-pointer"
            type="button"
          >
            <Icon source={ClipboardIcon} />
          </button>
        }
        onClose={() => toggleNotePopover(product.id)}
      >
        <div className="p-4 w-64">
          <BlockStack gap="300">
            <Text as="h3" variant="headingSm" fontWeight="semibold">
              Note
            </Text>
            <TextField
              label=""
              value={notes[product.id] || ""}
              onChange={(value) => handleNoteChange(product.id, value)}
              multiline={3}
              autoComplete="off"
            />
            <Button onClick={() => handleNoteSave(product.id)}>Save</Button>
          </BlockStack>
        </div>
      </Popover>
      <Icon source={MenuVerticalIcon} />
    </div>,

    // Available
    <div key={`available-${product.id}`}>
      {renderStatusBadge(product.available)}
    </div>,

    // On Hold
    <div key={`onhold-${product.id}`}>{renderStatusBadge(product.onHold)}</div>,

    // Out of Stock
    <div key={`outofstock-${product.id}`}>
      {renderStatusBadge(product.outOfStock)}
    </div>,

    // Total Variations
    <span key={`variations-${product.id}`} className=" text-sm ">
      {product.totalVariations}
    </span>,

    // Out of Stock Days
    // <span key={`days-${product.id}`} className="text-sm text-center">
    //   {product.outOfStockDays}
    // </span>,

    // Price (Buy/Sell)
    <BlockStack key={`price-${product.id}`} gap="100">
      <Text as="span" variant="bodySm">
        Buy: {product.buyPrice}
      </Text>
      <Text as="span" variant="bodySm">
        Sell: {product.sellPrice}
      </Text>
    </BlockStack>,

    // Profit
    <span key={`profit-${product.id}`} className="text-sm">
      {product.profit}
    </span>,

    // Item ID (Buy/Sell)
    <BlockStack key={`itemid-${product.id}`} gap="100">
      {renderIdWithCopy(product.buyItemId, "buy")}
      {renderIdWithCopy(product.sellItemId, "sell")}
    </BlockStack>,

    // Sold
    <span key={`sold-${product.id}`} className="text-sm text-center">
      {product.sold}
    </span>,

    // Days Without Sale
    <span key={`nosale-${product.id}`} className="text-sm text-center">
      {product.daysWithoutSale}
    </span>,

    // ASIN
    <span key={`asin-${product.id}`} className="text-sm text-center">
      {product.asin}
    </span>,

    // Tags
    <div key={`tags-${product.id}`} className="flex gap-1 ">
      <Badge tone="info">{product.tags[0]}</Badge>
      {product.tags.length > 1 && (
        <Tooltip
          content={
            <div className="flex flex-col gap-1">
              {product.tags.slice(1).map((tag, index) => (
                <div key={index}>{tag}</div>
              ))}
            </div>
          }
          dismissOnMouseOut
        >
          <span className="cursor-pointer">
            <Badge>{`+${product.tags.length - 1}`}</Badge>
          </span>
        </Tooltip>
      )}
    </div>,
  ]);

  return (
    <ProtectedRoute>
      <style dangerouslySetInnerHTML={{ __html: tableStyles }} />
      <Page fullWidth>
        <BlockStack gap="400">
          {/* Header */}
          <InlineStack align="space-between" blockAlign="center">
            <Text as="h1" variant="headingLg">
              Products ({dummyProducts.length})
            </Text>
            <Button>Add filter +</Button>
          </InlineStack>

          {/* Table */}

          <DataTable
            columnContentTypes={[
              "text", // Name
              "text", // Uploaded
              "numeric", // Available
              "numeric", // On Hold
              "numeric", // Out of Stock
              "numeric", // Total Variations
              "text", // Price
              "text", // Profit
              "text", // Item ID
              "numeric", // Sold
              "numeric", // Days Without Sale
              "text", // ASIN
              "text", // Tags
            ]}
            headings={[
              "Name",

              "Uploaded",
              "Available",
              "On Hold",
              "Out of Stock",
              "Total Variations",

              "Price",
              "Profit",
              "Item ID",
              "Sold",
              "Days Without Sale",
              "ASIN",
              "Tags",
            ]}
            rows={rows}
            hoverable
            fixedFirstColumns={2}
          />
        </BlockStack>
      </Page>
    </ProtectedRoute>
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
