import {
  CashDollarIcon as DollarSign,
  ChartLineIcon as TrendingUp,
  PackageIcon as Package,
  ChartVerticalFilledIcon,
} from "@shopify/polaris-icons";
import NivoChart from "./NivoChart";

interface AnalyticsProps {
  metrics?: {
    totalRevenue: number;
    totalProfit: number;
    totalOrders: number;
  };
}

const Analytics = ({ metrics }: AnalyticsProps) => {
  // Use default values if metrics not provided
  const analyticsData = metrics || {
    totalRevenue: 0,
    totalProfit: 0,
    totalOrders: 0,
  };
  return (
    <div className="flex flex-col gap-5 rounded-md bg-white p-4">
      <div className="flex items-center gap-2">
        <div className="p-2 bg-primary/20 rounded-md">
          <ChartVerticalFilledIcon className="h-6 w-6 text-primary" />
        </div>
        <h2 className="text-medium text-gray-900 flex items-center gap-2">
          Business Analytics
        </h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-xl border border-orange-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/20 rounded-lg">
              <DollarSign className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Revenue</p>
              <p className="font-bold text-sm">€{analyticsData.totalRevenue.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-600/20 rounded-lg">
              <TrendingUp className="h-4 w-4 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Profit</p>
              <p className="font-bold text-sm">€{analyticsData.totalProfit.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-600/20 rounded-lg">
              <Package className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Orders</p>
              <p className="font-bold text-sm">{analyticsData.totalOrders}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full h-96  rounded-md">
        <NivoChart />
      </div>
    </div>
  );
};

export default Analytics;
