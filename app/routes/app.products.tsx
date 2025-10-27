import Table from "app/components/Table";
import { useLoaderData } from "react-router";

export const loader = async () => {
  const response = await fetch(
    "https://api.quickdropx.com/platform/product/published?page=1&limit=10&sortOrder=-1&sortBy=published.createdAt&expired=true",
  );

  const res = await response.json();
  return res;
};

const Products = () => {
  const products = useLoaderData<typeof loader>();
  console.log("products", products);
  return (
    <s-page heading="Shopify app template" inlineSize="large">
      <div className="p-5">
        <Table />
      </div>
    </s-page>
  );
};

export default Products;
