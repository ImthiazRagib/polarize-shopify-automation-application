/* eslint-disable @typescript-eslint/no-explicit-any */
import { CollectionListIcon as TagIcon } from "@shopify/polaris-icons";

const TopSellingTags = ({ topSellingTags }: { topSellingTags: any[] }) => {
  // Color mapping to avoid dynamic Tailwind classes
  const getColorClasses = (color: string) => {
    const colorMap: Record<string, string> = {
      blue: "text-blue-700 bg-blue-100",
      purple: "text-purple-700 bg-purple-100",
      green: "text-green-700 bg-green-100",
      red: "text-red-700 bg-red-100",
      yellow: "text-yellow-700 bg-yellow-100",
    };
    return colorMap[color] || "text-gray-700 bg-gray-100";
  };

  return (
    <div className="hover:shadow-md transition-shadow  bg-white rounded-lg shadow-sm border border-gray-200 max-h-[400px] overflow-y-scroll">
      <div className="p-6">
        <h4 className="text-medium text-gray-900 flex items-center gap-2">
          <TagIcon className="h-8 w-8 text-primary p-1.5 bg-primary/10 rounded-md" />
          Top Selling Tags
        </h4>
      </div>
      <div className="p-6 pt-2">
        <div className="space-y-4">
          {topSellingTags.length > 0 ? (
            topSellingTags.map((tag, index) => (
              <div key={index} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span
                    className={`font-normal text-xs p-1 px-3 rounded-lg ${getColorClasses(tag.color)}`}
                  >
                    {tag.name}
                  </span>
                </div>
                <span className="text-xs">{tag.sales} sales</span>
              </div>
            ))
          ) : (
            <div className="text-center text-sm text-gray-500">
              No tags available
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopSellingTags;
