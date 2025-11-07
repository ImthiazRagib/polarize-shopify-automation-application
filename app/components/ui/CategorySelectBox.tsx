import { useCallback, useEffect, useRef, useState } from "react";
import Select, { components, MenuListProps, SingleValue, ActionMeta } from "react-select";
import FormText from "./FormText";
import { getCategories, Category } from "../../services/products.api";

export interface CategoryOption {
  label: string;
  value: string;
}

interface CategorySelectBoxProps {
  label?: string;
  placeholder?: string;
  value: CategoryOption | null;
  onChange: (value: CategoryOption | null) => void;
  showTooltip?: boolean;
  disabled?: boolean;
  tooltip?: string;
  region?: string;
}

const MenuList = (props: MenuListProps<CategoryOption>) => {
  const { children } = props;
  return (
    <components.MenuList {...props}>
      {children}
    </components.MenuList>
  );
};

export function CategorySelectBox({
  label,
  placeholder = "Select a category",
  value,
  onChange,
  showTooltip = false,
  disabled = false,
  tooltip,
  region = "IT",
}: CategorySelectBoxProps) {
  const [options, setOptions] = useState<CategoryOption[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const observerTarget = useRef<HTMLDivElement>(null);

  const loadCategories = useCallback(
    async (pageNum: number, search: string = "") => {
      setIsLoading(true);
      try {
        const response = await getCategories({
          page: pageNum,
          limit: 10,
          region,
          search,
        });

        console.log("Categories response:", response);

        if (response.success && response.data) {
          const newOptions = response.data.list.map((cat: Category) => ({
            label: cat.categoryName,
            value: cat._id,
          }));

          console.log("Mapped categories:", newOptions);

          if (pageNum === 1) {
            setOptions(newOptions);
          } else {
            setOptions((prev) => [...prev, ...newOptions]);
          }

          setHasMore(response.data.hasMore);
          setPage(pageNum);
        }
      } catch (error) {
        console.error("Error loading categories:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [region]
  );

  // Load initial categories
  useEffect(() => {
    loadCategories(1, "");
  }, [loadCategories]);

  const handleInputChange = (newValue: string) => {
    setSearchQuery(newValue);
    if (newValue) {
      loadCategories(1, newValue);
    } else {
      loadCategories(1, "");
    }
  };

  const handleMenuScrollToBottom = () => {
    console.log("Scroll to bottom - hasMore:", hasMore, "isLoading:", isLoading, "page:", page);
    if (hasMore && !isLoading) {
      loadCategories(page + 1, searchQuery);
    }
  };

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
      <Select<CategoryOption>
        className="basic-single"
        classNamePrefix="select"
        isDisabled={disabled}
        isLoading={isLoading}
        placeholder={placeholder}
        name="category"
        options={options}
        value={value}
        onChange={(newValue: SingleValue<CategoryOption>) => onChange(newValue)}
        onInputChange={handleInputChange}
        onMenuScrollToBottom={handleMenuScrollToBottom}
        components={{ MenuList }}
        isClearable
        isSearchable
        filterOption={null} // Disable built-in filtering since we're using API
      />
    </div>
  );
}
