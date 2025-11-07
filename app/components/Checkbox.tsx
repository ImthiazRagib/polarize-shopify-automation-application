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
      className={`
      relative h-4 w-4 appearance-none rounded border border-gray-400 align-middle
      transition-all outline-none focus:ring-2 focus:ring-primary/30
      checked:border-primary checked:bg-primary
      after:absolute after:top-1/2 after:left-1/2
      after:-translate-x-1/2 after:-translate-y-1/2
      after:text-white after:content-['✓']
      after:text-[12px]
      ${checked ? "after:block" : "after:hidden"}
      ${className}
    `}
    />
  );
};

export default Checkbox;
