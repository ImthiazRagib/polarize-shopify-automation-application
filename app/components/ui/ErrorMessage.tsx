const ErrorMessage = ({ children }: { children?: string }) =>
  children ? <p className="text-xs text-red-500">{children}</p> : null;

export default ErrorMessage;
