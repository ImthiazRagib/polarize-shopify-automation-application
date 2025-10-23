/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ComponentProps } from "react";
import type { FormikProps } from "formik";
import ErrorMessage from "./ErrorMessage";

const baseInput = "transition-all duration-300";

type ValidationState = {
  isLoading?: boolean;
  isSuccess?: boolean;
  isError?: boolean;
  errorMessage?: string;
};

type TextFieldProps = Omit<
  ComponentProps<"input">,
  "name" | "value" | "onChange"
> & {
  name: string;
  label?: string;
  formik?: FormikProps<any>;
  validation?: ValidationState;
  icon?: any;
  withValidation?: boolean;
  rootClassName?: string;
};

const TextField = ({
  name,
  label,
  formik,
  icon: Icon,
  type = "text",
  className,
  validation,
  rootClassName,
  ...rest
}: TextFieldProps) => {
  const error =
    (formik?.touched[name] && formik.errors[name]) || validation?.errorMessage;

  const value = formik?.values[name] ?? "";

  return (
    <fieldset className={`${rootClassName} space-y-2 w-full`}>
      {label && (
        <span className="flex items-center gap-1">
          {Icon && <Icon size={18} />}
          {label}
        </span>
      )}
      <div className="relative grid grid-flow-row gap-1">
        <input
          {...rest}
          type={type}
          name={name}
          value={value}
          onChange={formik?.handleChange}
          onBlur={formik?.handleBlur}
          className={`${baseInput} ${className} pr-10 text-sm placeholder:text-gray-400 appearance-none block w-full p-4 h-9 md:h-12 ${
            error ? "border border-red-500/50 focus:ring-red-500/20" : ""
          }`}
        />
        <ErrorMessage>
          {typeof error === "string"
            ? error
            : Array.isArray(error)
              ? error.join(", ")
              : error && typeof error === "object"
                ? JSON.stringify(error)
                : undefined}
        </ErrorMessage>
      </div>
    </fieldset>
  );
};

export default TextField;
