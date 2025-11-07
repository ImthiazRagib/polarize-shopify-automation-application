/* eslint-disable @typescript-eslint/no-explicit-any */

const SummaryCard = ({ stats }: { stats: any[] }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="p-6 border border-gray-200 rounded-lg flex justify-between items-center hover:shadow-md transition-shadow bg-white"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-normal text-gray-600 tracking-wide">
                {stat.title}
              </h3>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xl font-bold text-gray-900">
                {stat.value}
              </span>
              {/* <span
                className={`text-xs font-normal p-1 px-3 rounded-xl self-baseline ${
                  stat.isPositive
                    ? 'text-green-500 bg-green-50'
                    : 'text-red-500 bg-red-50'
                }`}>
                {stat.change}
              </span> */}
            </div>
          </div>
          <div className={` ${stat.color}`}>
            <img src={stat.icon} alt={stat.title} className="h-14" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCard;
