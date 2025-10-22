import { DataTable, Link } from "@shopify/polaris";

export default function Table() {
  const rows = [
    [
      <div key={1} className="">
        asad
        <div>
          <Link
            removeUnderline
            url="https://www.example.com"
            key="emerald-silk-gown"
          >
            Emerald Silk Gown
          </Link>
        </div>
      </div>,
      "$875.00",
      124689,
      140,
      "$121,500.00",
      "$14,240.00",
      "$14,240.00",
    ],
    [
      <Link
        removeUnderline
        url="https://www.example.com"
        key="mauve-cashmere-scarf"
      >
        Mauve Cashmere Scarf
      </Link>,
      "$230.00",
      124533,
      83,
      "$19,090.00",
      "$19,290.00",
      "$12,997.00",
    ],

    [
      <Link
        removeUnderline
        url="https://www.example.com"
        key="mauve-cashmere-scarf"
      >
        Mauve Cashmere Scarf
      </Link>,
      "$230.00",
      124533,
      83,
      "$19,090.00",
      "$17,880.00",
      "$11,280.00",
    ],
    [
      <Link
        removeUnderline
        url="https://www.example.com"
        key="navy-merino-wool"
      >
        Navy Merino Wool Blazer with khaki chinos and yellow belt
      </Link>,
      "$445.00",
      124518,
      32,
      "$14,240.00",
      "$11,111.00",
      "$17,211.00",
    ],
  ];

  return (
    <div>
      <DataTable
        columnContentTypes={[
          "text",
          "numeric",
          "numeric",
          "numeric",
          "numeric",
          "numeric",
          "numeric",
        ]}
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
