import ProductTab from "app/components/ProductTab";
import Scheuled from "app/components/Table";

export const productsTabs = [
  {
    label: "Products",
    value: "products",
    count: 2,
    component: ProductTab,
  },
  {
    label: "Description",
    value: "description",
    count: 1,
    component: Scheuled,
  },
  {
    label: "Variants",
    value: "variants",
    count: 2,
    component: Scheuled,
  },
  {
    label: "Images",
    value: "images",
    count: 2,
    component: Scheuled,
  },
  {
    label: "Item Specifications",
    value: "specifications",
    count: 2,
    component: Scheuled,
  },
];
