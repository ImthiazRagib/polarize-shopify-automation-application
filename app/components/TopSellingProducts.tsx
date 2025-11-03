/* eslint-disable @typescript-eslint/no-explicit-any */
import { PackageIcon } from "@shopify/polaris-icons";

const TopSellingProducts = ({
  topSellingProducts,
}: {
  topSellingProducts: any[];
}) => {
  return (
    <div className="hover:shadow-md transition-shadow  bg-white rounded-lg shadow-sm border border-gray-200 max-h-[400px] overflow-y-scroll">
      <div className="p-6">
        <h4 className="text-medium text-gray-900 flex items-center gap-2">
          <PackageIcon className="h-8 w-8 text-primary p-1.5 bg-primary/10 rounded-md" />
          Top Selling Products
        </h4>
      </div>
      <div className="p-6 pt-2">
        <div className="space-y-4">
          {topSellingProducts.length > 0 ? (
            topSellingProducts.map((product, index) => (
              <div key={index} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </div>
                  <span className="text-xs font-medium text-gray-900">
                    {product.name}
                  </span>
                </div>
                <span className="text-xs  font-medium">
                  €{typeof product.revenue === "number" ? product.revenue.toFixed(2) : product.revenue}
                </span>
              </div>
            ))
          ) : (
            <div className="text-center text-sm text-gray-500">
              No products available
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopSellingProducts;
