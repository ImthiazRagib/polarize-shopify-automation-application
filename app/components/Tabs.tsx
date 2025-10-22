interface Props {
  tabs: {
    label: string;
    value: string;
    count?: number;
    component: React.FC;
  }[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Tabs = ({ tabs, activeTab, setActiveTab }: Props) => {
  return (
    <>
      {tabs.map((btn, i) => (
        <button
          id={btn.value}
          key={i}
          className={`${btn.value == activeTab ? "bg-primary text-white border  border-primary" : " text-[#71717a] border border-transparent "} px-3 py-1 rounded-md  cursor-pointer transition-all duration-300`}
          onClick={() => setActiveTab(btn.value)}
        >
          {btn.label} {btn.count !== undefined && `(${btn.count})`}
        </button>
      ))}
    </>
  );
};

export default Tabs;
