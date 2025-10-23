import { cn } from "app/utils/cn";

/* eslint-disable react/prop-types */
interface ToggleSwitchProps {
  id: string;
  error?: string;
  label?: string;
  checked: boolean;
  disabled?: boolean;
  showStatus?: boolean;
  variant?: "bordered" | "default";
  onChange: (checked: boolean) => void;
  labelDirection?: "left" | "right" | "top";
  onBlur?: (e: React.FocusEvent<HTMLButtonElement>) => void;
}

const GlobalSwtich: React.FC<ToggleSwitchProps> = ({
  id,
  label,
  error,
  onBlur,
  checked,
  onChange,
  disabled = false,
  showStatus = false,
  variant = "default",
  labelDirection = "left",
}) => {
  const variantStyles = {
    bordered: {
      toggleContainer:
        "border h-12 rounded-xs flex items-center gap-3 justify-between px-3 py-2",
    },
    default: {
      toggleContainer: "flex items-center gap-3",
    },
  };

  return (
    <div className="flex flex-col gap-2">
      {label && labelDirection === "top" && (
        <label htmlFor={id} className="block text-xs font-medium text-gray-700">
          {label}
        </label>
      )}
      <div className={cn(variantStyles[variant].toggleContainer)}>
        {label && labelDirection === "left" && (
          <label
            htmlFor={id}
            className="block text-xs font-medium text-gray-700"
          >
            {label}
          </label>
        )}
        {showStatus && (
          <label
            htmlFor={id}
            className="block text-xs font-medium text-gray-700"
          >
            {checked ? "Active" : "Inactive"}
          </label>
        )}
        <button
          id={id}
          type="button"
          onBlur={onBlur}
          disabled={disabled}
          onClick={() => !disabled && onChange(!checked)}
          className={cn(
            "relative inline-flex h-4 w-9 items-center rounded-full transition-all duration-100 ease-in-out focus:outline-none focus:ring-none",
            checked ? "bg-primary/50" : "bg-gray-200",
            disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
            error && "border-2 border-red-500",
          )}
        >
          <span
            className={cn(
              "inline-block h-5 w-5 transform rounded-full bg-primary border-2 border-white transition-all duration-100 ease-out",
              checked ? "bg-primary translate-x-[21px]" : "translate-x-0.4",
            )}
          />
        </button>
        {label && labelDirection === "right" && (
          <label
            htmlFor={id}
            className="block text-xs font-medium text-gray-700"
          >
            {label}
          </label>
        )}
      </div>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};

export default GlobalSwtich;
