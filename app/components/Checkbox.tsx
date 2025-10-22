import React from "react";

type CheckboxProps = {
  id?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
};

const Checkbox: React.FC<CheckboxProps> = ({
  id,
  checked,
  defaultChecked,
  disabled = false,
  onChange,
  className = "",
}) => {
  const inputId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <input
      id={inputId}
      type="checkbox"
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      onChange={(e) => onChange?.(e.target.checked)}
      className={`h-4 w-4 appearance-none border rounded transition-all
          border-gray-400 checked:border-primary checked:bg-primary
          checked:before:content-['✔'] checked:before:text-white
          checked:before:text-[10px] checked:before:flex checked:before:items-center checked:before:justify-center
          focus:ring-2 focus:ring-primary/30 outline-none
          ${className}`}
    />
  );
};

export default Checkbox;
