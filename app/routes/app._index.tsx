/* eslint-disable @typescript-eslint/no-explicit-any */
import { Page } from "@shopify/polaris";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { DashboardContent } from "app/components/dashboard/DashboardContent";
import {
  statsData,
  topSellingProducts,
  topSellingTags,
} from "app/data/dashboard";
import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { useLoaderData, useRouteError } from "react-router";
import { authenticate } from "../shopify.server";
import { storeShopInfo } from "./api/shop-info";
import { ProtectedRoute } from "app/components/auth";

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
    admin: responseJson.data,
  };
};

export default function Index() {
  const { shop } = useLoaderData<typeof loader>();

  // Show dashboard if token EXISTS
  return (
    <ProtectedRoute>
      <Page fullWidth>
        <DashboardContent
          currencyCode={shop.currencyCode}
          statsData={statsData}
          topSellingTags={topSellingTags}
          topSellingProducts={topSellingProducts}
        />
      </Page>
    </ProtectedRoute>
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
