interface Props {
  title: string;
  onClick: () => void;
  isLoading?: boolean;
  classNames?: string;
}
const GlobalButton = ({ title, onClick, classNames, isLoading }: Props) => {
  return (
    <button
      className={`${classNames} bg-primary hover:bg-primary/50 px-3 py-1 cursor-pointer ${isLoading && "!opacity-80 !cursor-none"} rounded-md text-white shadow-sm`}
      onClick={onClick}
      disabled={isLoading}
    >
      {title || "Save"}
    </button>
  );
};

export default GlobalButton;
