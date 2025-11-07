interface Props {
  tabs: {
    label: string;
    value: string;
    count?: number;
    component: React.ComponentType<any>;
  }[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  containeClass?: string;
}

const Tabs = ({ tabs, activeTab, setActiveTab, containeClass }: Props) => {
  return (
    <div className={`${containeClass}`}>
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
    </div>
  );
};

export default Tabs;
