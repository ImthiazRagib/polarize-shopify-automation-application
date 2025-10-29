/* eslint-disable @typescript-eslint/no-explicit-any */
import { Page, Text } from "@shopify/polaris";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { DashboardContent } from "app/components/dashboard/DashboardContent";
import { LoginPrompt } from "app/components/dashboard/LoginPrompt";
import {
  statsData,
  topSellingProducts,
  topSellingTags,
} from "app/data/dashboard";
import { PLATFORM_URL } from "app/utils/constants";
import { getShopifyRedirectUrl } from "app/utils/getShopifyRedirectUrl";
import {
  getAccessTokenFromCookie,
  setAccessTokenCookie,
} from "app/utils/storage";
import { useEffect, useState } from "react";
import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { useLoaderData, useRouteError, useSearchParams } from "react-router";
import { authenticate } from "../shopify.server";
import { storeShopInfo } from "./api/shop-info";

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
  const [searchParams, setSearchParams] = useSearchParams();
  const [hasToken, setHasToken] = useState<boolean>(false);
  const [isChecking, setIsChecking] = useState<boolean>(true);

  const checkToken = () => {
    const token = getAccessTokenFromCookie();
    setHasToken(!!token);
    setIsChecking(false);
  };

  useEffect(() => {
    // Check for access token in query params
    const accessTokenFromQuery = searchParams.get("access_token");

    if (accessTokenFromQuery) {
      // Store token in cookies
      setAccessTokenCookie(accessTokenFromQuery);
      setHasToken(true);
      setIsChecking(false);

      // Remove token from URL for security
      searchParams.delete("access_token");
      setSearchParams(searchParams, { replace: true });
    } else {
      // If not in query params, check cookies
      checkToken();
    }
  }, [searchParams, setSearchParams]);

  const handleLoginClick = () => {
    // Get clean Shopify admin URL for redirect (not Cloudflare URL)
    const shopifyRedirectUrl = getShopifyRedirectUrl(
      shop.myshopifyDomain,
      "app",
    );

    // Use local development URL or production URL based on environment

    const loginUrl = `${PLATFORM_URL}/login?shopify_redirect=${encodeURIComponent(shopifyRedirectUrl)}`;

    // Open in new tab
    window.open(loginUrl, "_blank");
  };

  // Show loading state while checking token
  if (isChecking) {
    return (
      <Page fullWidth>
        <div className="flex justify-center items-center min-h-[400px]">
          <Text as="p" variant="bodyLg">
            Loading...
          </Text>
        </div>
      </Page>
    );
  }

  // Show login prompt if NO token
  if (!hasToken) {
    return (
      <Page fullWidth>
        <LoginPrompt onLoginClick={handleLoginClick} />
      </Page>
    );
  }

  // Show dashboard if token EXISTS
  return (
    <Page fullWidth>
      <DashboardContent
        currencyCode={shop.currencyCode}
        statsData={statsData}
        topSellingTags={topSellingTags}
        topSellingProducts={topSellingProducts}
      />
    </Page>
  );
}

export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
