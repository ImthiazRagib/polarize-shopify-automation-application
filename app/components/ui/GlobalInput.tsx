/* eslint-disable @typescript-eslint/no-explicit-any */
// import CloseIcon from "@mui/icons-material/Close";
import {
  XIcon as CloseIcon,
  ViewIcon as VisibilityIcon,
} from "@shopify/polaris-icons";
import { CSSProperties, ReactNode, useRef, useState } from "react";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import FormText from "../FormText";
import { FormikErrors, FormikTouched } from "formik";
import { cn } from "@/lib/utils";
import CustomTooltip from "../ui/Tooltip";

type ErrorType =
  | string
  | string[]
  | FormikErrors<any>
  | FormikErrors<any>[]
  | undefined;
type TouchedType =
  | boolean
  | FormikTouched<any>
  | FormikTouched<any>[]
  | undefined;

export default function GlobalInput({
  type,
  name,
  placeholder = "",
  label,
  clearEnable = false,
  className = "",
  labelClassName,
  value,
  handleOnChange,
  handleClear,
  disabled = false,
  additionalText,
  infoText,
  onBlur,
  error = "",
  touched = false,
  step,
  isRequired = false,
  onPaste,
  min,
  max,
  endAdornmentIcon = null,
  symbol,
  onKeyDown,
  onFocus,
  rightSection,
  styles,
  isTooltip,
  customTooltipContent,
  autocomplete = "on",
}: {
  type:
    | "text"
    | "email"
    | "password"
    | "button"
    | "number"
    | "date"
    | "month"
    | "time";
  name: string;
  placeholder?: string;
  label?: any;
  clearEnable?: boolean;
  className?: string;
  labelClassName?: string;
  value?: string | number;
  handleOnChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleClear?: () => void;
  disabled?: boolean;
  additionalText?: string;
  infoText?: any;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  error?: ErrorType;
  touched?: TouchedType;
  step?: string;
  isRequired?: boolean;
  onPaste?: (event: React.ClipboardEvent<HTMLInputElement>) => void;
  min?: string;
  max?: number | undefined;
  endAdornmentIcon?: any;
  symbol?: string;
  styles?: CSSProperties | undefined;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  rightSection?: ReactNode;
  autocomplete?: string;
  isTooltip?: boolean;
  customTooltipContent?: any;
}): JSX.Element {
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleClick = () => {
    if (inputRef.current && type === "time") {
      inputRef.current.focus();
      inputRef.current.showPicker();
    }
  };

  return (
    <div className="w-full flex flex-col gap-2">
      {!infoText && label && (
        <div className="flex items-center gap-3">
          <label
            htmlFor={name}
            className={cn(
              "block text-xs sm:text-sm font-normal text-grayish",
              labelClassName,
            )}
          >
            {isRequired && <span className="text-red-500">* </span>}
            {label}
          </label>
          {isTooltip && (
            <CustomTooltip
              tooltip={customTooltipContent}
              contentClassName="!p-0 !border-none !bg-white !text-black"
            />
          )}
        </div>
      )}

      {infoText && (
        <FormText
          className="text-semibold font-medium"
          text={label}
          infoText={infoText}
        />
      )}
      <div
        className={`relative inline-block w-full ${additionalText && "flex items-center "}`}
      >
        <input
          style={styles}
          ref={inputRef}
          type={type === "password" && showPassword ? "text" : type}
          name={name}
          placeholder={placeholder}
          className={
            `${symbol && "ps-8 pe-16"} ${(name === "from" || name === "to") && "ps-[4rem]"} w-full border ${error && touched ? "border-red-500" : "border-gray-300"}  text-gray-900 text-xs rounded block p-3 hover:border-primary focus:outline-none ${
              disabled ? "cursor-not-allowed" : ""
            } ` + className
          }
          value={value ?? ""}
          onChange={handleOnChange}
          disabled={disabled}
          onBlur={onBlur}
          onFocus={onFocus}
          step={step}
          onPaste={onPaste}
          min={min}
          maxLength={max}
          onKeyDown={onKeyDown}
          onClick={handleClick}
          autoComplete={autocomplete}
        />
        {symbol && (
          <div className="absolute inset-y-0 start-0 flex items-center pointer-events-none z-20 ps-4 text-xs">
            <span className="text-gray-500 text-xs">{symbol}</span>
          </div>
        )}

        {additionalText && (
          <span className="mx-auto px-1">{additionalText}</span>
        )}
        {type === "password" && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
            onClick={togglePasswordVisibility}
          >
            {showPassword ? (
              <VisibilityIcon fontSize="small" className="!text-gray-500" />
            ) : (
              <VisibilityOffIcon fontSize="small" className="!text-gray-500" />
            )}
          </button>
        )}
        {clearEnable && value !== "" && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
            onClick={handleClear}
          >
            <CloseIcon fontSize="small" className="!text-gray-500" />
          </button>
        )}
        {endAdornmentIcon && (
          <div className={`absolute inset-y-0 right-0 pr-3 flex items-center`}>
            {endAdornmentIcon}
          </div>
        )}

        {rightSection && rightSection}
      </div>
      {error && touched && (
        <p className="text-xs font-semibold text-red-500">
          {typeof error === "string" && error}
        </p>
      )}
    </div>
  );
}
