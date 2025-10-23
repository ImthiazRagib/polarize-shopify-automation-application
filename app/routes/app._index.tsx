/* eslint-disable @typescript-eslint/no-explicit-any */
import { QuestionCircleIcon } from "@shopify/polaris-icons";
import { boundary } from "@shopify/shopify-app-react-router/server";
import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { useLoaderData } from "react-router";
import { authenticate } from "../shopify.server";
import { storeShopInfo } from "./api/shop-info";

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
const summary = [
  {
    title: "Profit",
    value: "$0",
    toolTipContent: "price $0",
  },
  {
    title: "Orders",
    value: 0,
    toolTipContent: "Orders 0",
  },
  {
    title: "Total Revenue",
    value: "$0",
    toolTipContent: "Revenue $0",
  },
  {
    title: "New Products",
    value: 0,
    toolTipContent: "Products $0",
  },
];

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
    <s-page heading="Welcome to QuickDropX" inlineSize="large">
      <div className="flex flex-col gap-4 p-5">
        <div className="bg-white rounded-md p-4 flex w-full gap-4 border border-gray-200">
          {summary.map((content, key: number) => (
            <div
              key={key}
              className={`flex flex-col gap-2 ${key == summary.length - 1 ? "" : "border-r"} border-gray-200 w-full`}
            >
              <div className="flex align-middle items-center">
                <span className="font-medium text-sm">{content.title}</span>

                <QuestionCircleIcon className="w-5 h-5 text-gray-50" />
              </div>
              <span className="font-bold text-lg">{content.value}</span>
            </div>
          ))}
        </div>
      </div>
    </s-page>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
