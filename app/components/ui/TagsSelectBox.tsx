// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { useEffect, useMemo, useRef, useState } from "react";
// import AsyncCreatableSelect from "react-select/async-creatable";
// import FormText from "./FormText";

// type Option = { label: string; value: string; isDisabled?: boolean };

// interface TagsSelectBoxProps {
//   label?: string;
//   placeholder?: string;
//   selectedTags: string[];
//   onTagsChange: (tags: string[]) => void;
//   tooltip?: string;
//   className?: string;
//   width?: string;
//   availableTags: string[]; // Tags list from parent
//   isLoading?: boolean; // Loading state from parent
//   onLoadMore?: () => void; // Callback for pagination
//   onSearch?: (search: string) => Promise<string[]>; // Callback for search
// }

// export function TagsSelectBox({
//   label = "Tags",
//   placeholder = "Search tags...",
//   selectedTags = [],
//   onTagsChange,
//   tooltip = "Define the tags of this product",
//   className = "",
//   width = "100%",
//   availableTags = [],
//   isLoading = false,
//   onLoadMore,
//   onSearch,
// }: TagsSelectBoxProps) {
//   const [tagValue, setTagValue] = useState("");
//   const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
//   const isSearchingRef = useRef(false);
//   const lastSearchRef = useRef("");

//   // Cleanup timer on unmount
//   useEffect(() => {
//     return () => {
//       if (debounceTimerRef.current) {
//         clearTimeout(debounceTimerRef.current);
//       }
//     };
//   }, []);

//   // Memoize tag options to prevent recreation on every render
//   const tagOptions: Option[] = useMemo(
//     () =>
//       availableTags.map((tag) => ({
//         label: tag,
//         value: tag,
//       })),
//     [availableTags],
//   );

//   // Load tags with search - with debouncing
//   const loadSearchTagOptions = (
//     inputValue: string,
//     callback: (options: Option[]) => void,
//   ) => {
//     console.log("📥 loadSearchTagOptions called with:", inputValue);

//     // Clear previous timer
//     if (debounceTimerRef.current) {
//       clearTimeout(debounceTimerRef.current);
//     }

//     // If no input or empty, return default options immediately
//     if (!inputValue || inputValue.trim().length === 0) {
//       console.log("⏩ No input, returning default options");
//       callback(tagOptions);
//       return;
//     }

//     // Prevent duplicate searches for the same query
//     if (isSearchingRef.current && lastSearchRef.current === inputValue) {
//       console.log("⏸️  Already searching for this query, skipping");
//       return;
//     }

//     console.log("⏱️  Starting debounce timer (800ms)");
//     // Debounce the search
//     debounceTimerRef.current = setTimeout(async () => {
//       console.log("🚀 Debounce timer fired, calling API");
//       // Mark as searching
//       isSearchingRef.current = true;
//       lastSearchRef.current = inputValue;

//       if (onSearch) {
//         try {
//           const tags = await onSearch(inputValue);
//           callback(tags.map((tag) => ({ label: tag, value: tag })));
//         } catch (error) {
//           console.error("Error searching tags:", error);
//           callback([]);
//         } finally {
//           isSearchingRef.current = false;
//         }
//       } else {
//         // Fallback to local filtering if no search handler
//         const filtered = tagOptions.filter((opt) =>
//           opt.label.toLowerCase().includes(inputValue.toLowerCase()),
//         );
//         callback(filtered);
//         isSearchingRef.current = false;
//       }
//     }, 800); // 800ms debounce delay
//   };

//   // Handle scroll to bottom for pagination
//   const handleMenuScrollToBottom = () => {
//     if (isLoading || tagValue) return;
//     if (onLoadMore) {
//       onLoadMore();
//     }
//   };

//   const customStyles = {
//     control: (provided: any, state: any) => ({
//       ...provided,
//       minHeight: 45,
//       fontSize: "0.8rem",
//       width: width,
//       border: state?.isFocused ? "1px solid #F79A20" : "1px solid #D1D5DB",
//       outline: state.isFocused ? "1px solid #F79A20" : "none",
//       "&:hover": {
//         border: "1px solid #F79A20",
//       },
//       cursor: state?.isDisabled ? "not-allowed !important" : "pointer",
//       boxShadow: "none",
//     }),
//     placeholder: (provided: any) => ({
//       ...provided,
//       fontSize: "0.8rem",
//     }),
//     menu: (provided: any) => ({
//       ...provided,
//       width: width,
//       fontSize: "0.8rem",
//       zIndex: 9999,
//     }),
//     option: (provided: any, state: any) => ({
//       ...provided,
//       color: state.isSelected
//         ? "white"
//         : state.data.isDisabled
//           ? "black"
//           : "inherit",
//       backgroundColor: state.data.isDisabled
//         ? "#F3F4F6"
//         : state.isSelected
//           ? "#F59E0BCC"
//           : provided.backgroundColor,
//       fontSize: state.data.isDisabled ? "0.9rem" : "0.8rem",
//       cursor: "pointer",
//       opacity: state.data.isDisabled ? 0.5 : 1,
//     }),
//     menuPortal: (provided: any) => ({
//       ...provided,
//       zIndex: 10000,
//     }),
//     multiValue: (provided: any) => ({
//       ...provided,
//       backgroundColor: "#FEF3C7",
//       borderRadius: "4px",
//     }),
//     multiValueLabel: (provided: any) => ({
//       ...provided,
//       color: "#92400E",
//       fontSize: "0.8rem",
//     }),
//     multiValueRemove: (provided: any) => ({
//       ...provided,
//       color: "#92400E",
//       ":hover": {
//         backgroundColor: "#F59E0B",
//         color: "white",
//       },
//     }),
//   };

//   const options = isLoading
//     ? [
//         ...tagOptions,
//         {
//           label: "Loading More Tags ...",
//           value: "",
//           isDisabled: true,
//         },
//       ]
//     : tagOptions;

//   return (
//     <div className={`flex flex-col gap-2 w-full ${className}`}>
//       {label && (
//         <label className="block text-sm font-medium text-grayish">
//           {tooltip ? (
//             <FormText
//               className="text-semibold font-medium"
//               text={label}
//               infoText={tooltip}
//             />
//           ) : (
//             label
//           )}
//         </label>
//       )}
//       <AsyncCreatableSelect
//         isMulti
//         defaultOptions={options}
//         cacheOptions={false}
//         className="w-full"
//         maxMenuHeight={220}
//         styles={customStyles}
//         loadOptions={loadSearchTagOptions}
//         menuPortalTarget={document.body}
//         menuPosition="fixed"
//         onChange={(values: any) => {
//           const newValues = values ? values.map((value: any) => value.value) : [];
//           onTagsChange(newValues);
//           if (tagValue) {
//             setTagValue("");
//           }
//         }}
//         onInputChange={(e: string) => {
//           setTagValue(e);
//         }}
//         value={
//           selectedTags.map((tag) => ({
//             value: tag,
//             label: tag,
//           })) || []
//         }
//         placeholder={placeholder}
//         onMenuScrollToBottom={handleMenuScrollToBottom}
//         inputValue={tagValue}
//         onCreateOption={(inputValue: string) => {
//           onTagsChange([...selectedTags, inputValue]);
//           setTagValue("");
//         }}
//       />
//     </div>
//   );
// }

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useRef, useState } from "react";
import AsyncCreatableSelect from "react-select/async-creatable";
import FormText from "./FormText";

type Option = { label: string; value: string; isDisabled?: boolean };

interface TagsSelectBoxProps {
  label?: string;
  placeholder?: string;
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  tooltip?: string;
  className?: string;
  width?: string;
  availableTags: string[];
  isLoading?: boolean;
  onLoadMore?: () => void;
  onSearch?: (search: string) => Promise<string[]>;
}

export function TagsSelectBox({
  label = "Tags",
  placeholder = "Search tags...",
  selectedTags = [],
  onTagsChange,
  tooltip,
  className = "",
  width = "100%",
  availableTags = [],
  isLoading = false,
  onLoadMore,
  onSearch,
}: TagsSelectBoxProps) {
  const [inputValue, setInputValue] = useState("");
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  // Local + paginated options
  const options: Option[] = useMemo(
    () => [
      ...availableTags.map((t: any) => ({ label: t?.tag, value: t?.tag })),
      ...(isLoading
        ? [{ label: "Loading more tags...", value: "", isDisabled: true }]
        : []),
    ],
    [availableTags, isLoading],
  );

  console.log("tags and list", availableTags);

  /**
   * ✅ Only trigger API search when user types something
   * (avoid calling API when input is empty or dropdown opens)
   */
  const loadSearchTagOptions = async (
    inputValue: string,
    callback: (options: Option[]) => void,
  ) => {
    if (!onSearch) return callback(options);

    if (!inputValue.trim()) {
      // show existing available tags only
      return callback(options);
    }

    // debounce user typing
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

    debounceTimerRef.current = setTimeout(async () => {
      try {
        const tags = await onSearch(inputValue);
        callback(tags.map((t) => ({ label: t, value: t })));
      } catch (err) {
        console.error("Error searching tags:", err);
        callback([]);
      }
    }, 600);
  };

  // Handle scroll bottom pagination
  const handleScrollBottom = () => {
    if (!isLoading && onLoadMore && !inputValue.trim()) onLoadMore();
  };

  const customStyles = {
    control: (provided: any, state: any) => ({
      ...provided,
      minHeight: 45,
      fontSize: "0.8rem",
      width,
      border: state.isFocused ? "1px solid #F79A20" : "1px solid #D1D5DB",
      "&:hover": { border: "1px solid #F79A20" },
      boxShadow: "none",
    }),
    menu: (provided: any) => ({
      ...provided,
      width,
      fontSize: "0.8rem",
      zIndex: 9999,
    }),
    multiValue: (p: any) => ({
      ...p,
      backgroundColor: "#FEF3C7",
      borderRadius: "4px",
    }),
    multiValueLabel: (p: any) => ({
      ...p,
      color: "#92400E",
      fontSize: "0.8rem",
    }),
    multiValueRemove: (p: any) => ({
      ...p,
      color: "#92400E",
      ":hover": { backgroundColor: "#F59E0B", color: "white" },
    }),
  };

  return (
    <div className={`flex flex-col gap-2 w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-grayish">
          {tooltip ? (
            <FormText text={label} infoText={tooltip} className="text-sm" />
          ) : (
            label
          )}
        </label>
      )}

      <AsyncCreatableSelect
        isMulti
        cacheOptions={false}
        options={options}
        /** 🟢 Important: Disable default options to stop initial API calls */
        defaultOptions={options}
        // loadOptions={loadSearchTagOptions}
        // styles={customStyles}
        // menuPortalTarget={document.body}
        // menuPosition="fixed"
        // placeholder={placeholder}
        // value={selectedTags.map((tag) => ({ label: tag, value: tag }))}
        inputValue={inputValue}
        onInputChange={setInputValue}
        onChange={(values: any) =>
          onTagsChange(values ? values.map((v: any) => v.label) : [])
        }
        // onCreateOption={(newTag: string) => {
        //   if (!selectedTags.includes(newTag)) {
        //     onTagsChange([...selectedTags, newTag]);
        //   }
        // }}
        // onMenuScrollToBottom={handleScrollBottom}
      />
    </div>
  );
}
