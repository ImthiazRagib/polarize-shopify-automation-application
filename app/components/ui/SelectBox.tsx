import Select from "react-select";
import FormText from "./FormText";

interface SelectBoxOption {
  label: string;
  value: string;
}

interface SelectBoxProps {
  label?: string;
  placeholder?: string;
  value: string;
  options: SelectBoxOption[];
  onChange: (value: string) => void;
  showTooltip?: boolean;
  disabled?: boolean;
  tooltip?: string;
}

export function SelectBox({
  label,
  placeholder = "Select an option",
  value,
  options,
  onChange,
  showTooltip = false,
  disabled = false,
  tooltip,
}: SelectBoxProps) {
  return (
    <div className="w-full">
      {/* Label */}
      {label && (
        <label className="flex items-center gap-1 mb-2 text-sm font-medium text-grayish">
          {showTooltip && tooltip ? (
            <FormText
              className="text-sm font-medium"
              text={label}
              infoText={tooltip}
            />
          ) : (
            label
          )}
        </label>
      )}

      {/* Select Field */}
      <Select
        className="basic-single"
        classNamePrefix="select"
        isDisabled={disabled}
        // isLoading={}
        placeholder={placeholder}
        name="color"
        options={options}
        value={options.find((opt) => opt.value === value)}
        onChange={(selectedOption) => onChange(selectedOption?.value || "")}
      />
    </div>
  );
}
