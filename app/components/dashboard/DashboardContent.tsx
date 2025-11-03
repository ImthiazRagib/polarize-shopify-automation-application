/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, InlineStack, Layout, Text } from "@shopify/polaris";
import { CalendarIcon } from "@shopify/polaris-icons";
import TopSellingProducts from "app/components/TopSellingProducts";
import TopSellingTags from "app/components/TopSellingTags";
import SummaryCard from "app/components/ui/SummaryCard";

interface DashboardContentProps {
  currencyCode?: string;
  statsData: Array<{
    title: string;
    value: string;
    icon: string;
    color: string;
  }>;
  topSellingTags: Array<{
    name: string;
    sales: number;
    color: string;
  }>;
  topSellingProducts: Array<{
    name: string;
    revenue: number;
  }>;
  analyticsData?: {
    totalRevenue: number;
    totalProfit: number;
    totalOrders: number;
  };
}

export function DashboardContent({
  currencyCode = "USD",
  statsData,
  topSellingTags,
  topSellingProducts,
  // analyticsData,
}: DashboardContentProps) {
  return (
    <div className="">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Welcome to QuickDropX</h1>
        <InlineStack gap="200" align="start">
          <Button icon={CalendarIcon} variant="plain" size="slim">
            Last 7 days
          </Button>
          <Text as="span" variant="bodyMd" tone="subdued">
            Currency: {currencyCode}
          </Text>
        </InlineStack>
      </div>

      <Layout>
        {/* Stats Cards Row */}
        <Layout.Section>
          <div className="flex w-full">
            <SummaryCard stats={statsData} />
          </div>
        </Layout.Section>

        {/* Sales Overview Chart and Overview Stats */}
        {/* <Layout.Section>
          <Analytics metrics={analyticsData} />
        </Layout.Section> */}

        {/* Bottom Row - Top 5 Products and Tags */}
        <Layout.Section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <TopSellingTags topSellingTags={topSellingTags} />
            <TopSellingProducts topSellingProducts={topSellingProducts} />
          </div>
        </Layout.Section>
      </Layout>
    </div>
  );
}
