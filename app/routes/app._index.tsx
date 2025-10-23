/* eslint-disable @typescript-eslint/no-explicit-any */
import { QuestionCircleIcon, CalendarIcon } from "@shopify/polaris-icons";
import { boundary } from "@shopify/shopify-app-react-router/server";
import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { useLoaderData } from "react-router";
import { authenticate } from "../shopify.server";
import { storeShopInfo } from "./api/shop-info";
import {
  Page,
  Layout,
  Card,
  Text,
  BlockStack,
  InlineStack,
  Icon,
  Button,
  Divider,
} from "@shopify/polaris";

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
    title: "Profit",
    value: "$0",
    hasTooltip: true,
  },
  {
    title: "Orders",
    value: "0",
    hasTooltip: true,
  },
  {
    title: "Total Revenue",
    value: "$0",
    hasTooltip: true,
  },
  {
    title: "New Products",
    value: "3",
    hasTooltip: true,
  },
];

const overviewData = [
  { label: "Average Profit", value: "$0" },
  { label: "Average Sell Order Cost", value: "$0" },
  { label: "Average Buy Order Cost", value: "$0" },
  { label: "Max Profit On Order", value: "$0" },
  { label: "Total Products Cost", value: "$0" },
];

export default function Index() {
  const { shop } = useLoaderData<typeof loader>();
  console.log(shop);

  return (
    <Page fullWidth>
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold mb-2">Welcome to AutoDS!</h1>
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
            <div className="grid grid-cols-4 gap-4 mb-6">
              {statsData.map((stat, index) => (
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
              ))}
            </div>
          </Layout.Section>

          {/* Sales Overview Chart and Overview Stats */}
          <Layout.Section>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {/* Sales Overview - takes 2 columns */}
              <div className="col-span-2">
                <Card>
                  <div className="p-6">
                    <Text as="h3" variant="headingMd" fontWeight="semibold">
                      Sales Overview
                    </Text>
                    <div className="mt-6 relative" style={{ height: "200px" }}>
                      {/* Y-axis labels */}
                      <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500">
                        <span>$10</span>
                        <span>$5</span>
                        <span>$0</span>
                      </div>
                      {/* Chart area with grid lines */}
                      <div className="ml-8 h-full border-l border-b border-gray-200 relative">
                        <div className="absolute inset-0 flex flex-col justify-between">
                          <div className="border-t border-gray-100"></div>
                          <div className="border-t border-gray-100"></div>
                          <div className="border-t border-gray-100"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Overview Stats - takes 1 column */}
              <div>
                <Card>
                  <div className="p-6">
                    <Text as="h3" variant="headingMd" fontWeight="semibold">
                      Overview
                    </Text>
                    <div className="mt-4">
                      <BlockStack gap="400">
                        {overviewData.map((item, index) => (
                          <div key={index}>
                            <InlineStack
                              align="space-between"
                              blockAlign="center"
                            >
                              <Text as="p" variant="bodyMd" tone="subdued">
                                {item.label}
                              </Text>
                              <Text
                                as="p"
                                variant="bodyMd"
                                fontWeight="semibold"
                              >
                                {item.value}
                              </Text>
                            </InlineStack>
                          </div>
                        ))}
                      </BlockStack>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </Layout.Section>

          {/* Bottom Row - Top 5 Products and Tags */}
          <Layout.Section>
            <div className="grid grid-cols-2 gap-4">
              {/* Top 5 Selling Products */}
              <Card>
                <div className="p-6">
                  <InlineStack align="space-between" blockAlign="center">
                    <Text as="h3" variant="headingMd" fontWeight="semibold">
                      Top 5 Selling Products
                    </Text>
                    <Button icon={CalendarIcon} variant="plain" size="slim">
                      Last 7 days
                    </Button>
                  </InlineStack>
                  <div className="mt-6 flex flex-col items-center justify-center py-12">
                    <div className="w-24 h-24 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
                      <svg
                        width="48"
                        height="48"
                        viewBox="0 0 48 48"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect
                          x="12"
                          y="16"
                          width="24"
                          height="20"
                          rx="2"
                          fill="#E3E3E3"
                        />
                        <rect
                          x="16"
                          y="12"
                          width="16"
                          height="2"
                          rx="1"
                          fill="#E3E3E3"
                        />
                        <line
                          x1="18"
                          y1="22"
                          x2="26"
                          y2="22"
                          stroke="#F79A20"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <line
                          x1="18"
                          y1="26"
                          x2="30"
                          y2="26"
                          stroke="#F79A20"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <line
                          x1="18"
                          y1="30"
                          x2="24"
                          y2="30"
                          stroke="#F79A20"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <Text as="p" variant="bodyMd" alignment="center">
                      We didn't find any products
                    </Text>
                  </div>
                </div>
              </Card>

              {/* Top 5 Selling Tags */}
              <Card>
                <div className="p-6">
                  <InlineStack align="space-between" blockAlign="center">
                    <Text as="h3" variant="headingMd" fontWeight="semibold">
                      Top 5 Selling Tags
                    </Text>
                    <Button icon={CalendarIcon} variant="plain" size="slim">
                      Last 7 days
                    </Button>
                  </InlineStack>
                  <div className="mt-6 flex flex-col items-center justify-center py-12">
                    <div className="w-24 h-24 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
                      <svg
                        width="48"
                        height="48"
                        viewBox="0 0 48 48"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect
                          x="12"
                          y="16"
                          width="24"
                          height="20"
                          rx="2"
                          fill="#E3E3E3"
                        />
                        <rect
                          x="16"
                          y="12"
                          width="16"
                          height="2"
                          rx="1"
                          fill="#E3E3E3"
                        />
                        <line
                          x1="18"
                          y1="22"
                          x2="26"
                          y2="22"
                          stroke="#F79A20"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <line
                          x1="18"
                          y1="26"
                          x2="30"
                          y2="26"
                          stroke="#F79A20"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <line
                          x1="18"
                          y1="30"
                          x2="24"
                          y2="30"
                          stroke="#F79A20"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <Text as="p" variant="bodyMd" alignment="center">
                      We didn't find any tags
                    </Text>
                  </div>
                </div>
              </Card>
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
