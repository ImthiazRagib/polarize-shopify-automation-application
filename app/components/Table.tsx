/* eslint-disable @typescript-eslint/no-explicit-any */
import { DataTable, Link } from "@shopify/polaris";

export default function Table() {
  const rawData = [
    {
      productName: "Emerald Silk Gown",
      url: "https://www.example.com",
      price: 875,
      sku: 124689,
      quantity: 140,
      cost: 14240,
    },
    {
      productName: null,
      url: "",
      price: null,
      sku: null,
      quantity: null,
      cost: null,
    },
  ];

  // Transform for Polaris DataTable
  const rows = rawData.map((item, index) => [
    <div key={index} className="flex gap-2 justify-start items-center">
      {/* <Checkbox
        checked={false}
        onChange={() => console.log("checkbox toggled")}
        className="cursor-pointer text-gray-400 hover:text-primary"
      /> */}
      <img
        src={noProductImage}
        alt={item.productName || "Unknown Product"}
        className="aspect-square flex-shrink-0 w-12 h-12 border rounded-md border-gray-300 overflow-hidden"
      />
      <div className="flex flex-col gap-1">
        <span className="text-gray-700 text-md">{item.productName || "-"}</span>
        <span className="text-xs text-gray-500">
          category:{" "}
          <span className="text-gray-700 ">{item.productName || "-"}</span>
        </span>
      </div>
    </div>,
    // Price
    `$${item.price?.toFixed(2) || "0.00"}`,
    // SKU
    item.sku || "-",
    // Quantity
    item.quantity ?? 0,
    // Total
    `$${item.price && item.quantity ? (item.price * item.quantity).toFixed(2) : "0.00"}`,
    // Cost
    `$${item.cost?.toFixed(2) || "0.00"}`,
    // Profit
    `$${item.price && item.quantity && item.cost != null ? (item.price * item.quantity - item.cost).toFixed(2) : "0.00"}`,
  ]);

  return (
    <div>
      <DataTable
        columnContentTypes={[] as any}
        headings={[
          "Product",
          "Price",
          "SKU Number",
          "Net quantity",
          "Net sales",
          "Gross sales",
          "Discounts",
        ]}
        rows={rows}
        // totals={["", "", "", 255, "$155,830.00", "", ""]}
        sortable={[false, true, false, false, true]}
        defaultSortDirection="descending"
        initialSortColumnIndex={4}
        stickyHeader
        fixedFirstColumns={2}
      />
    </div>
  );
}
