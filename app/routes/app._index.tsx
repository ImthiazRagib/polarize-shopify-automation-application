/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, InlineStack, Layout, Page, Text } from "@shopify/polaris";
import { CalendarIcon } from "@shopify/polaris-icons";
import { boundary } from "@shopify/shopify-app-react-router/server";
import Analytics from "app/components/Analytics";
import TopSellingProducts from "app/components/TopSellingProducts";
import TopSellingTags from "app/components/TopSellingTags";
import SummaryCard from "app/components/ui/SummaryCard";
import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { useLoaderData } from "react-router";
import { authenticate } from "../shopify.server";
import { storeShopInfo } from "./api/shop-info";

const topSellingTags = [
  {
    name: "smartWatch",
    color: "yellow",
    sales: "4",
  },
  {
    name: "dogbed",
    color: "gray",
    sales: "41",
  },
  {
    name: "catFood",
    color: "yellow",
    sales: "14",
  },
];
const topSellingProducts = [
  {
    name: "Dog Bed Cat Bed Pet Beds with Thickened PP Cotton Dog Cave",
    revenue: "4",
  },
  {
    name: "Smart Fitness Tracker Watch for Android/Ios - IP68 Waterproof",
    revenue: "50",
  },
  {
    name: "Steel Mace Bell for Strength Training - Support Full Body",
    revenue: "100",
  },
];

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

const statsData = [
  {
    title: "Total Profits",
    value: "€40",
    hasTooltip: true,
    icon: "https://platform.quickdropx.com/img/dashboard/3d/profits.png",
  },
  {
    title: "Total Commissions",
    value: "€50",
    hasTooltip: true,
    icon: "	https://platform.quickdropx.com/img/dashboard/3d/commissions.png",
  },
  {
    title: "Total Sales",
    value: "€779.71",
    hasTooltip: true,
    icon: "	https://platform.quickdropx.com/img/dashboard/3d/sales.png",
  },
  {
    title: "Total Orders",
    value: "3",
    hasTooltip: true,
    icon: "https://platform.quickdropx.com/img/dashboard/3d/orders.png",
  },
  {
    title: "Orders Delivered",
    value: "3",
    hasTooltip: true,
    icon: "https://platform.quickdropx.com/img/dashboard/3d/delivered.png",
  },
  {
    title: "Orders Pending",
    value: "3",
    hasTooltip: true,
    icon: "	https://platform.quickdropx.com/img/dashboard/3d/pending.png",
  },
];

// const overviewData = [
//   { label: "Average Profit", value: "$0" },
//   { label: "Average Sell Order Cost", value: "$0" },
//   { label: "Average Buy Order Cost", value: "$0" },
//   { label: "Max Profit On Order", value: "$0" },
//   { label: "Total Products Cost", value: "$0" },
// ];

export default function Index() {
  const { shop } = useLoaderData<typeof loader>();
  console.log(shop);

  return (
    <Page fullWidth>
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold mb-2">Welcome to QuickDropX</h1>
          <InlineStack gap="200" align="start">
            <Button icon={CalendarIcon} variant="plain" size="slim">
              Last 7 days
            </Button>
            <Text as="span" variant="bodyMd" tone="subdued">
              Currency: USD
            </Text>
          </InlineStack>
        </div>

        <Layout>
          {/* Stats Cards Row */}
          <Layout.Section>
            <div className="flex w-full">
              {/* {statsData.map((stat, index) => (
                <Card key={index}>
                  <div className="p-4">
                    <InlineStack align="space-between" blockAlign="start">
                      <Text as="p" variant="bodyMd" tone="subdued">
                        {stat.title}
                      </Text>
                      {stat.hasTooltip && (
                        <Icon source={QuestionCircleIcon} tone="subdued" />
                      )}
                    </InlineStack>
                    <div className="mt-2">
                      <Text as="h2" variant="heading2xl">
                        {stat.value}
                      </Text>
                    </div>
                  </div>
                </Card>
              ))} */}
              <SummaryCard stats={statsData} />
            </div>
          </Layout.Section>

          {/* Sales Overview Chart and Overview Stats */}
          <Layout.Section>
            <Analytics />
          </Layout.Section>

          {/* Bottom Row - Top 5 Products and Tags */}
          <Layout.Section>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <TopSellingTags topSellingTags={topSellingTags} />
              <TopSellingProducts topSellingProducts={topSellingProducts} />
            </div>
          </Layout.Section>
        </Layout>
      </div>
    </Page>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
