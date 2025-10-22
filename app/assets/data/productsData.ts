import ProductPinnedView from "app/components/ProductPinnedView";
import Scheuled from "app/components/drafts/Scheuled";

export const productsTabs = [
  {
    label: "Products",
    value: "products",
    count: 2,
    component: ProductPinnedView,
  },
  {
    label: "Untracked Products",
    value: "untracked",
    count: 1,
    component: Scheuled,
  },
  {
    label: "Exported Products",
    value: "exported",
    count: 2,
    component: Scheuled,
  },
];
