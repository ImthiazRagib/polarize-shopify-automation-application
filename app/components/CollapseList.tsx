import { Collapsible, Icon } from "@shopify/polaris";
import { ChevronDownIcon, ChevronRightIcon } from "@shopify/polaris-icons";
import { productsTabs } from "app/assets/data/productsData";
import { useState } from "react";
import noProductImage from "../assets/images/no-product.jpg";
import Checkbox from "./Checkbox";
import Image from "./Image";
import Tabs from "./Tabs";
import ProductTab from "./ProductTab";

const content = [
  {
    id: 1,
    title:
      "Magnetic Gym Water Bottle Bag Non Slip Magnetic Gym Sling Bag Portable Magnetic Water Bottle Carrier Holder for Gym Accessories",
    destination: "Amazon",
    description: "Product description",
    supplier: "Aliexpress",
    variant: 3,
    link: "https://www.google.com",
    viewSimilarProducts: "#",
    viewSourceProduct: "#",
    image: "asas",
  },
  {
    id: 2,
    title:
      "Magnetic Gym Water Bottle Bag Non Slip Magnetic Gym Sling Bag Portable Magnetic Water Bottle Carrier Holder for Gym Accessories",
    destination: "eBay",
    description: "Another description",
    supplier: "Alibaba",
    variant: 2,
    link: "https://www.bing.com",
    viewSimilarProducts: "#",
    viewSourceProduct: "#",
    image: "asas",
  },
];

const CollapseList = () => {
  const [selected, setSelected] = useState<number[]>([]);
  const [openRows, setOpenRows] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState(productsTabs[0].value);

  const allSelected = selected.length === content.length;

  const toggleAll = () => {
    setSelected(allSelected ? [] : content.map((_, i) => i));
  };

  console.log(toggleAll);

  const toggleItem = (index: number) => {
    setSelected((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  const toggleCollapse = (index: number) => {
    setOpenRows((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  const renderComponent = () => {
    switch (activeTab) {
      case "overview":
        return <ProductTab />;

      case "details":
        return <ProductTab />;

      case "pricing":
        return <ProductTab />;

      default:
        return <ProductTab />;
    }
  };

  return (
    <div className="flex flex-col gap-2 py-4">
      {content.map((item, i) => {
        const isOpen = openRows.includes(i);

        return (
          <div key={i} className="flex flex-col">
            {/* --- Row --- */}
            <div className="flex justify-between items-center gap-4 border-b border-[#e9ebef] p-3 bg-white rounded-md">
              <div className="flex gap-3 items-center">
                <div className="flex items-center">
                  {/* Checkbox */}
                  <Checkbox
                    id={`checkbox-${i}`}
                    checked={selected.includes(i)}
                    onChange={() => toggleItem(i)}
                  />

                  {/* Arrow Button */}
                  <button
                    onClick={() => toggleCollapse(i)}
                    className="p-1 rounded  transition-all duration-200"
                  >
                    <Icon
                      source={isOpen ? ChevronDownIcon : ChevronRightIcon}
                      tone="base"
                    />
                  </button>

                  {/* Product Image */}
                  <Image
                    title={item.description}
                    mainImage={noProductImage}
                    className="w-10 h-10"
                  />
                </div>
                {/* Product Info */}
                <div className=" flex flex-col gap-1">
                  <a
                    href={item.link}
                    rel="noreferrer"
                    target="_blank"
                    className="text-md text-[#1d1d20] hover:underline font-bold"
                  >
                    {item.title}
                  </a>

                  <div className="flex flex-wrap items-center gap-1 text-xs text-[#7b7b7c]">
                    <div>Destination</div>
                    <div>|</div>
                    <div>{item.destination}</div>
                    <div>|</div>
                    <div className="flex items-center gap-1">
                      Supplier: <span>{item.supplier}</span>
                    </div>
                    <div>|</div>
                    <div>Variants: {item.variant}</div>
                    <div>|</div>
                    <a
                      href={item.viewSourceProduct}
                      rel="noreferrer"
                      className="text-blue-400"
                    >
                      View source product
                    </a>
                    <div>|</div>
                    <a
                      href={item.viewSimilarProducts}
                      rel="noreferrer"
                      className="text-blue-400"
                    >
                      View similar products
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Actions */}
              <div className="flex gap-2 items-center">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary text-[#a0a0a2] cursor-pointer"
                >
                  new
                </a>
                <button className="hover:bg-primary hover:text-white px-2 py-1 border rounded-sm border-primary cursor-pointer transition-all duration-300">
                  + Publish
                </button>
              </div>
            </div>

            {/* --- Collapsible Section --- */}
            <Collapsible
              open={isOpen}
              id={`collapse-${item.id}`}
              transition={{ duration: "400ms", timingFunction: "ease-in-out" }}
            >
              <div className="bg-white p-4 rounded-b-md">
                <Tabs
                  tabs={productsTabs}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                />
                <div>{renderComponent()}</div>
              </div>
            </Collapsible>
          </div>
        );
      })}
    </div>
  );
};

export default CollapseList;
