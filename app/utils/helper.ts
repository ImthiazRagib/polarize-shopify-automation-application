/* eslint-disable @typescript-eslint/no-explicit-any */
export const truncateString = (str: string, len: number) => {
  if (str.length <= len) return str;

  return str.slice(0, len) + " ...";
};

export const getTagColor = (index: number) => {
  const colors = ["blue", "purple", "green", "red", "yellow"];
  return colors[index % colors.length];
};

export const transformDashboardData = (
  apiData: any,
  currencySymbol: string = "$",
) => {
  if (!apiData) return null;

  // Stats data from API
  const stats = [
    {
      title: "Total Profits",
      value: `${currencySymbol}${apiData.totalProfit?.toFixed(2) || "0.00"}`,
      change: "+12.5%",
      isPositive: true,
      icon: "https://platform.quickdropx.com/img/dashboard/3d/profits.png",
      color: "text-orange-500",
    },
    {
      title: "Total Commissions",
      value: `${currencySymbol}${apiData.totalCommissions?.toFixed(2) || "0.00"}`,
      change: "+8.2%",
      isPositive: true,
      icon: "https://platform.quickdropx.com/img/dashboard/3d/profits.png",
      color: "text-orange-500",
    },
    {
      title: "Total Sales",
      value: `${currencySymbol}${apiData.totalSales?.toFixed(2) || "0.00"}`,
      change: "+15.3%",
      isPositive: true,
      icon: "	https://platform.quickdropx.com/img/dashboard/3d/commissions.png",
      color: "text-orange-500",
    },
    {
      title: "Total Orders",
      value: apiData.totalOrders?.toString() || "0",
      change: "+23.4%",
      isPositive: true,
      icon: "https://platform.quickdropx.com/img/dashboard/3d/orders.png",
      color: "text-orange-500",
    },
    {
      title: "Orders Delivered",
      value: apiData.totalOrdersDelivered?.toString() || "0",
      change: "+18.9%",
      isPositive: true,
      icon: "https://platform.quickdropx.com/img/dashboard/3d/delivered.png",
      color: "text-orange-500",
    },
    {
      title: "Orders Pending",
      value: apiData.totalOrdersPending?.toString() || "0",
      change: "-5.2%",
      isPositive: false,
      icon: "	https://platform.quickdropx.com/img/dashboard/3d/pending.png",
      color: "text-yellow-500",
    },
  ];

  const formatTimeAgo = (dateString: any) => {
    const date: any = new Date(dateString);
    const now: any = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) {
      return `${diffInSeconds} seconds ago`;
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    } else {
      const days = Math.floor(diffInSeconds / 86400);
      return `${days} day${days > 1 ? "s" : ""} ago`;
    }
  };

  const recentActivity =
    apiData.userActivity?.map((activity: any) => ({
      type: activity.activityType,
      message: activity.msg,
      time: formatTimeAgo(activity.createdAt),
    })) || [];

  // Transform top selling tags from API
  const getTagColor = (index: any) => {
    const colors = ["blue", "purple", "green", "red", "yellow"];
    return colors[index % colors.length];
  };

  // Group tags by tag name and sum their quantities
  const tagGroups: any = {};
  apiData.topSellingTags?.forEach((item: any) => {
    if (tagGroups[item.tag]) {
      tagGroups[item.tag] += item.totalQuantity;
    } else {
      tagGroups[item.tag] = item.totalQuantity;
    }
  });

  const topSellingTags = Object.entries(tagGroups).map(
    ([tag, sales], index) => ({
      name: tag,
      sales: sales,
      color: getTagColor(index),
    }),
  );

  // Transform top selling products from API
  const topSellingProducts =
    apiData.topSellingProducts?.map((product: any) => ({
      name: product.title,
      revenue: product.totalSell,
    })) || [];

  return {
    stats,
    recentActivity,
    topSellingTags,
    topSellingProducts,
    completedSteps: apiData.completedSteps || 0,
  };
};
