import { useLoaderData, useRouteError } from "react-router";
import { authenticate } from "app/shopify.server";
import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { storeShopInfo } from "./api/shop-info";
import axios from "axios";

interface Product {
  id: string;
  title: string;
  handle: string;
  status: string;
  image?: {
    src: string;
    altText?: string;
  };
  variants?: Array<{
    price: string;
  }>;
}

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const auth = await authenticate.admin(request);
  const { admin, session, sessionToken } = auth;

  // Fetch shop details via GraphQL
  const response = await admin.graphql(`#graphql
    {
      shop {
        id
        name
        myshopifyDomain
        primaryDomain {
          url
        }
        email
        plan {
          displayName
        }
        currencyCode
      }
    }
  `);

  const orders = await admin.graphql(`#graphql
    {
      orders(first: 5) {
        edges {
          node {
            id
            name
            createdAt
          }
        }
      }
    }
  `);

  const responseJson = await response.json();
  const ordersJson = await orders.json();

  // Store shop info to external backend
  await storeShopInfo(responseJson.data.shop, { ...session, sessionToken });

  // Fetch products from external API
  let products: Product[] = [];
  try {
    const res = await axios.get<Product[]>(
      `${process.env.ENDPOINT_URL}/v1/shopify/products`
    );
    products = res.data;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    // Continue without products rather than failing the entire page
  }

  return {
    scopes: session.scope,
    shop: responseJson.data.shop,
    orders: ordersJson.data.orders,
    products,
  };
};

export default function Shop() {
  const { shop, products } = useLoaderData<typeof loader>();

  return (
    <s-page heading="Shop">
      Shop Info
      <s-section heading="Shop Details">
        <s-stack direction="block" gap="base">
          <s-text>{shop.name}</s-text>
          <s-text >{shop.primaryDomain?.url}</s-text>
          <s-text>{shop.email}</s-text>
          <s-text>
            {shop.plan?.displayName} · {shop.currencyCode}
          </s-text>
        </s-stack>
      </s-section>

      {/* Products */}
      <s-section heading="Products">
        {!products.length ? (
          <s-text>No products found</s-text>
        ) : (
          <s-stack direction="vertical" gap="loose">
            {products.map((product) => (
              <s-card
                key={product.id}
                className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
              >
                <s-stack direction="vertical" gap="base">
                  <s-thumbnail
                    size="large"
                    src={product.image?.src || "/placeholder.png"}
                    alt={product.image?.altText || product.title}
                  ></s-thumbnail>

                  <s-text variant="headingMd">{product.title}</s-text>
                  <s-text tone="subdued" variant="bodySm">
                    Handle: #{product.handle}
                  </s-text>

                  <s-badge tone={product.status === "ACTIVE" ? "success" : "critical"}>
                    {product.status}
                  </s-badge>

                  <s-box padding="base" style={{ marginTop: "1rem" }}>
                    <s-stack direction="horizontal" gap="base" alignment="center">
                      <s-text variant="headingLg" tone="success">
                        ${product.variants?.[0]?.price || "—"}
                      </s-text>

                      <s-button
                        variant="primary"
                        // onClick={() => window.open(`/products/${product.id}`, "_blank")}
                        style={{ marginLeft: "auto" }} // pushes button to the right
                      >
                        View →
                      </s-button>

                      <s-button
                        variant="primary"
                        // onClick={() => window.open(`/products/${product.id}`, "_blank")}
                        style={{ marginLeft: "auto" }} // pushes button to the right
                      >
                        Import +  {/* Add to QuickDropX */}
                      </s-button>
                    </s-stack>
                  </s-box>

                </s-stack>
              </s-card>
            ))}
          </s-stack>
        )}
      </s-section>
    </s-page>
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
