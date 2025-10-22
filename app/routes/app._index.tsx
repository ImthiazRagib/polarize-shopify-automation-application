import { boundary } from "@shopify/shopify-app-react-router/server";
import Table from "app/components/Table";
import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { useLoaderData } from "react-router";
import { authenticate } from "../shopify.server";
import { storeShopInfo } from "./api/shop-info";
import CollapsibleList from "app/components/CollapibleList";

// export const loader = async ({ request }: LoaderFunctionArgs) => {
//   await authenticate.admin(request);

//   return null;
// };

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const auth = await authenticate.admin(request);
  const { admin, session, sessionToken } = auth;

  // ✅ GraphQL: get shop details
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

  //* STORE SHOP INFO TO QUICKDROPX DB.
  await storeShopInfo(responseJson.data.shop, { ...session, sessionToken });

  return {
    scopes: session.scope,
    shop: responseJson.data.shop,
    orders: ordersJson.data.orders,
    auth,
  };
};

// export const action = async ({ request }: ActionFunctionArgs) => {
//   const { admin } = await authenticate.admin(request);
//   const color = ["Red", "Orange", "Yellow", "Green"][
//     Math.floor(Math.random() * 4)
//   ];
//   const response = await admin.graphql(
//     `#graphql
//       mutation populateProduct($product: ProductCreateInput!) {
//         productCreate(product: $product) {
//           product {
//             id
//             title
//             handle
//             status
//             variants(first: 10) {
//               edges {
//                 node {
//                   id
//                   price
//                   barcode
//                   createdAt
//                 }
//               }
//             }
//           }
//         }
//       }`,
//     {
//       variables: {
//         product: {
//           title: `${color} Snowboard`,
//         },
//       },
//     },
//   );
//   const responseJson = await response.json();

//   const product = responseJson.data!.productCreate!.product!;
//   const variantId = product.variants.edges[0]!.node!.id!;

//   const variantResponse = await admin.graphql(
//     `#graphql
//     mutation shopifyReactRouterTemplateUpdateVariant($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
//       productVariantsBulkUpdate(productId: $productId, variants: $variants) {
//         productVariants {
//           id
//           price
//           barcode
//           createdAt
//         }
//       }
//     }`,
//     {
//       variables: {
//         productId: product.id,
//         variants: [{ id: variantId, price: "100.00" }],
//       },
//     },
//   );

//   const variantResponseJson = await variantResponse.json();

//   return {
//     product: responseJson!.data!.productCreate!.product,
//     variant:
//       variantResponseJson!.data!.productVariantsBulkUpdate!.productVariants,
//   };
// };

export default function Index() {
  const { shop } = useLoaderData<typeof loader>();
  console.log(shop);

  // const shopify = useAppBridge();
  // const isLoading =
  //   ["loading", "submitting"].includes(fetcher.state) &&
  //   fetcher.formMethod === "POST";

  // useEffect(() => {
  //   if (fetcher.data?.product?.id) {
  //     shopify.toast.show("Product created");
  //   }
  // }, [fetcher.data?.product?.id, shopify]);

  // const generateProduct = () => fetcher.submit({}, { method: "POST" });

  return (
    <s-page heading="Shopify app template" inlineSize="large">
      <div className="p-5">
        <CollapsibleList />
        <Table />
      </div>
    </s-page>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
