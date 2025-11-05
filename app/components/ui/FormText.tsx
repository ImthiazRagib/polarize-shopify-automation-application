import { Icon, Tooltip } from "@shopify/polaris";
import { QuestionCircleIcon } from "@shopify/polaris-icons";

interface FormTextProps {
  text: string;
  className?: string;
  infoText?: string;
}

export default function FormText({
  text,
  className = "",
  infoText,
}: FormTextProps) {
  if (infoText) {
    return (
      <span className={`inline-flex items-center gap-1 ${className}`}>
        {text}
        <Tooltip content={infoText}>
          <Icon source={QuestionCircleIcon} tone="subdued" />
        </Tooltip>
      </span>
    );
  }

  return <span className={className}>{text}</span>;
}
