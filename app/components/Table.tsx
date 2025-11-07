/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { DataTable, Badge, Button, Tooltip, Link } from "@shopify/polaris";
import noProductImage from "../assets/images/no-product.jpg";
import { truncateString } from "app/utils/helper";

export default function Table() {
  const rawData = [
    {
      productName:
        "Magnetic Gym Water Bottle Bag Non Slip Magnetic Gym Sling Bag Portable Magnetic Water Bottle Carrier Holder for Gym Accessories",
      image: "adsfdsaf",
      uploaded: "2024-10-10",
      url: "https://www.example.com",
      available: 1,
      onHold: 2,
      outOfStock: 2,
      totalVariations: 1,
      outOFStockDays: 0,
      price: {
        buy: 10,
        sell: 10,
      },
      profit: 19,
      itemId: {
        buy: 10,
        sell: 10,
      },
      sold: 10,
      daysWithoutSale: 0,
      asin: "124689",
      tags: ["tag1", "tag2", "tag3"],
    },
  ];

  // Keep track of tooltip state for each row
  const [activeTooltips, setActiveTooltips] = useState<boolean[]>(
    Array(rawData.length).fill(false),
  );

  const toggleTooltip = (index: number) => {
    setActiveTooltips((prev) =>
      prev.map((val, i) => (i === index ? !val : val)),
    );
  };

  // Transform for Polaris DataTable
  const rows = rawData.map((item, index) => {
    const firstTag = item.tags?.[0] || "-";
    const remainingTags = item.tags?.slice(1) || [];
    const tagCount = remainingTags.length;

    return [
      // Product
      <div key={index} className="flex gap-2 items-center">
        <Link onClick={() => console.log("asad")}>
          <img
            src={noProductImage}
            alt={item.productName || "Unknown Product"}
            className="aspect-square w-12 h-12 rounded border border-gray-300 overflow-hidden flex-shrink-0"
          />
        </Link>
        <div className="flex flex-col gap-1">
          <span className="text-gray-700 font-bold">
            {truncateString(item.productName || "-", 40)}
          </span>
        </div>
      </div>,

      <div key={index}> {item.uploaded}</div>,

      // Status badges
      <Badge key={index} tone="success">
        {item.available.toString() ?? 0}
      </Badge>,

      <Badge key={index} tone="attention">
        {item.onHold.toString() ?? 0}
      </Badge>,

      <Badge key={index} tone="critical">
        {item.totalVariations.toString() ?? 0}
      </Badge>,

      item.outOfStock ?? 0,

      // OutOfStock Days
      item.outOFStockDays ?? 0,

      // Price buy/sell
      <div key={index} className="flex flex-col gap-1">
        <span className="text-gray-700 text-sm">
          Buy: ${item.price?.buy?.toFixed(2) || "0.00"}
        </span>
        <span className="text-gray-700 text-sm">
          Sell: ${item.price?.sell?.toFixed(2) || "0.00"}
        </span>
      </div>,

      // Profit
      `$${item.profit?.toFixed(2) || "0.00"}`,

      //Item ID
      <div key={index} className="flex flex-col gap-1">
        <span className="text-gray-700 text-sm">
          Buy: ${item.price?.buy?.toFixed(2) || "0.00"}
        </span>
        <span className="text-gray-700 text-sm">
          Sell: ${item.price?.sell?.toFixed(2) || "0.00"}
        </span>
      </div>,

      // Sold
      item.sold ?? 0,

      // Days without sale
      item.daysWithoutSale ?? 0,

      // ASIN
      item.asin || "-",

      // Tags
      <div key={index} className="flex items-center gap-1">
        <Badge tone="magic">{firstTag}</Badge>
        {tagCount > 0 && (
          <Tooltip
            content={remainingTags.join(", ")}
            active={activeTooltips[index]}
            preferredPosition="above"
          >
            <Button
              size="slim"
              tone="success"
              onClick={() => toggleTooltip(index)}
            >
              +{tagCount as any}
            </Button>
          </Tooltip>
        )}
      </div>,
    ];
  });

  return (
    <div>
      <DataTable
        columnContentTypes={Array(rows[0]?.length || 0).fill("text")}
        headings={[
          "Product",
          "Uploaded",
          "Available",
          "On Hold",
          "Total Variations",
          "Out Of Stock",
          "Out Of Stock Days",
          "Price",
          "Profit",
          "Item ID",
          "Sold",
          "Days Without Sale",
          "ASIN",
          "Tags",
        ]}
        rows={rows}
        stickyHeader
        fixedFirstColumns={2}
        pagination={{
          hasNext: true,
          onNext: () => {},
        }}
        verticalAlign="middle"
      />
    </div>
  );
}
