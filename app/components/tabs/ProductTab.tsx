/* eslint-disable @typescript-eslint/no-explicit-any */
import { BlockStack, Button, InlineStack } from "@shopify/polaris";
import { useCallback, useEffect, useState } from "react";
import GlobalSwitch from "../ui/GlobalSwitch";
import { SelectBox } from "../ui/SelectBox";
import { TagsSelectBox } from "../ui/TagsSelectBox";
import FormText from "../ui/FormText";
import { getTags } from "../../services/products.api";

export function ProductTab({ product }: any) {
  const [title, setTitle] = useState(product.title);
  const [tags, setTags] = useState<string[]>(product.tags || []);
  const [category, setCategory] = useState("Skirts");
  const [shippingMethod, setShippingMethod] = useState(
    product.shippingMethod || "Softcare Express",
  );
  const [paymentPolicy, setPaymentPolicy] = useState("eBay payments");
  const [shippingPolicy, setShippingPolicy] = useState("3-5 giorni");
  const [returnPolicy, setReturnPolicy] = useState("Return");
  const [pricingStrategy, setPricingStrategy] = useState(
    "Default Pricing Strategy",
  );
  const [countryLocation, setCountryLocation] = useState("World Wide");
  const [defaultCity, setDefaultCity] = useState("");
  const [brand, setBrand] = useState(product.brand || "");
  const [useDynamicPolicies, setUseDynamicPolicies] = useState(false);

  const [isChecked, setIsChecked] = useState({
    stockMonitoring: product.stockMonitoring || false,
    priceMonitoring: product.priceMonitoring || false,
    autoOrder: product.autoOrder || false,
    autoRelist: false,
  });

  // Tags state
  const [availableTags, setAvailableTags] = useState<string[]>([]);
  const [tagsLoading, setTagsLoading] = useState(false);
  const [tagsPage, setTagsPage] = useState(1);
  const [hasMoreTags, setHasMoreTags] = useState(true);

  // const loadTags = useCallback(
  //   async (page: number, search: string) => {
  //     if (tagsLoading) return;

  //     setTagsLoading(true);
  //     try {
  //       const response = await getTags({
  //         page,
  //         limit: 10,
  //         search,
  //       });

  //       if (response.success && response.data) {
  //         if (page === 1) {
  //           setAvailableTags(response.data.list);
  //         } else {
  //           setAvailableTags((prev) => [...prev, ...response.data.list]);
  //         }
  //         setHasMoreTags(response.data.hasMore);
  //         setTagsPage(page);
  //       }
  //     } catch (error) {
  //       console.error("Error loading tags:", error);
  //     } finally {
  //       setTagsLoading(false);
  //     }
  //   },
  //   [tagsLoading],
  // );

  // // Load initial tags
  // useEffect(() => {
  //   loadTags(1, "");
  //   // }, [loadTags]);
  // }, []);

  // const handleTagsSearch = async (searchQuery: string): Promise<string[]> => {
  //   console.log("🔍 Searching tags for:", searchQuery);
  //   try {
  //     const response = await getTags({
  //       page: 1,
  //       limit: 10,
  //       search: searchQuery,
  //     });

  //     if (response.success && response.data) {
  //       console.log("✅ Tags found:", response.data.tags.length);
  //       return response.data.tags;
  //     }
  //   } catch (error) {
  //     console.error("❌ Error searching tags:", error);
  //   }
  //   return [];
  // };

  // const handleLoadMoreTags = () => {
  //   if (hasMoreTags && !tagsLoading) {
  //     loadTags(tagsPage + 1, "");
  //   }
  // };

  // Options for dropdowns

  const loadTags = useCallback(
    async (page: number, search: string) => {
      // if (tagsLoading) return;
      setTagsLoading(true);

      try {
        const response = await getTags({ page, limit: 10, search });
        console.log("response", response);
        if (response.data) {
          const newTags = response.data.list || response.data.list || [];
          console.log("new tags", newTags);
          if (page === 1) setAvailableTags(newTags);
          else setAvailableTags((prev) => [...prev, ...newTags]);

          setHasMoreTags(response.data.hasMore);
          setTagsPage(page);
        }
      } catch (err) {
        console.error("Error loading tags:", err);
      } finally {
        setTagsLoading(false);
      }
    },
    [tagsLoading],
  );

  useEffect(() => {
    loadTags(tagsPage, "");
  }, []);

  const handleTagsSearch = async (search: string): Promise<string[]> => {
    const response = await getTags({ page: 1, limit: 10, search });
    return response.success && response.data
      ? response.data.list || response.data.list || []
      : [];
  };

  const handleLoadMoreTags = () => {
    if (hasMoreTags && !tagsLoading) loadTags(tagsPage + 1, "");
  };

  const categoryOptions = [
    { label: "Skirts", value: "Skirts" },
    { label: "Dresses", value: "Dresses" },
    { label: "Tops", value: "Tops" },
  ];

  const shippingOptions = [
    { label: "Softcare Express", value: "Softcare Express" },
    { label: "Cheapest With Tracking", value: "Cheapest With Tracking" },
    { label: "Fastest Shipping", value: "Fastest Shipping" },
  ];

  const paymentPolicyOptions = [
    { label: "eBay payments", value: "eBay payments" },
    { label: "PayPal", value: "PayPal" },
    { label: "Credit Card", value: "Credit Card" },
  ];

  const shippingPolicyOptions = [
    { label: "3-5 giorni", value: "3-5 giorni" },
    { label: "1-2 giorni", value: "1-2 giorni" },
    { label: "5-7 giorni", value: "5-7 giorni" },
  ];

  const returnPolicyOptions = [
    { label: "Return", value: "Return" },
    { label: "No Returns", value: "No Returns" },
    { label: "30 Days Return", value: "30 Days Return" },
  ];

  const pricingStrategyOptions = [
    { label: "Default Pricing Strategy", value: "Default Pricing Strategy" },
    { label: "Premium Pricing", value: "Premium Pricing" },
    { label: "Economy Pricing", value: "Economy Pricing" },
  ];

  const countryOptions = [
    { label: "World Wide", value: "World Wide" },
    { label: "United States", value: "United States" },
    { label: "Europe", value: "Europe" },
    { label: "Asia", value: "Asia" },
  ];

  return (
    <BlockStack gap="400">
      {/* Title Section */}
      <div className="flex flex-col gap-2 w-full pt-1">
        <div className="flex items-end lg:items-center flex-col justify-center lg:flex-row gap-2">
          <div className="flex flex-col gap-2 w-full">
            <span className="block text-sm font-medium text-grayish">
              <FormText
                className="text-sm font-medium"
                text={`Title (${title.length}/80)`}
                infoText="A selling channel, such as eBay, might restrict the number of characters in a title. Some keywords may prevent the listing from uploading."
              />
            </span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#F79A20]"
              maxLength={80}
              placeholder="Pro Wireless Gaming Mouse: 10 Customizable Controls..."
            />
          </div>
          <div className="flex items-center gap-2 mt-0 lg:mt-7 w-full lg:w-auto justify-end lg:justify-start">
            <Button
              size="slim"
              onClick={() => setTitle(product.title)}
              tone="success"
            >
              Original Title
            </Button>
            <Button size="slim">✨ Optimize With AI</Button>
          </div>
        </div>
      </div>

      {/* Category & Shipping Methods */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SelectBox
          label="Category"
          value={category}
          options={categoryOptions}
          onChange={setCategory}
          showTooltip
        />
        <SelectBox
          label="Shipping Methods"
          value={shippingMethod}
          options={shippingOptions}
          onChange={setShippingMethod}
          showTooltip
        />
      </div>

      {/* Tags */}
      <TagsSelectBox
        label="Tags"
        placeholder="Search tags..."
        selectedTags={tags}
        onTagsChange={setTags}
        tooltip="Define the tags of this product"
        availableTags={availableTags}
        isLoading={tagsLoading}
        onLoadMore={handleLoadMoreTags}
        onSearch={handleTagsSearch}
      />

      {/* Use Dynamic Policies */}
      <div className="flex items-center gap-2 pt-1">
        <GlobalSwitch
          id="dynamic-policies"
          checked={useDynamicPolicies}
          label="Use Dynamic Policies (Shipping, Payment, Returns)."
          onChange={() => setUseDynamicPolicies(!useDynamicPolicies)}
          labelDirection="right"
        />
      </div>

      {/* Payment & Shipping Policy */}
      {!useDynamicPolicies && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <SelectBox
              label="Payment Policy"
              value={paymentPolicy}
              options={paymentPolicyOptions}
              onChange={setPaymentPolicy}
              showTooltip
            />
            <SelectBox
              label="Shipping Policy"
              value={shippingPolicy}
              options={shippingPolicyOptions}
              onChange={setShippingPolicy}
              showTooltip
            />
          </div>

          {/* Return Policy & Pricing Strategy */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <SelectBox
              label="Return Policy"
              value={returnPolicy}
              options={returnPolicyOptions}
              onChange={setReturnPolicy}
              showTooltip
            />
            <SelectBox
              label="Pricing Strategy"
              value={pricingStrategy}
              options={pricingStrategyOptions}
              onChange={setPricingStrategy}
              showTooltip
            />
          </div>
        </>
      )}

      {/* Country Location & Default City */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SelectBox
          label="Country Location"
          value={countryLocation}
          options={countryOptions}
          onChange={setCountryLocation}
          showTooltip
        />
        <div className="flex flex-col gap-2">
          <span className="block text-sm font-medium text-grayish">
            <FormText
              className="text-sm font-medium"
              text="Default City"
              infoText="Which city the product is being shipped from. (If you're not sure, use any city which exists in the country)."
            />
          </span>
          <input
            type="text"
            value={defaultCity}
            onChange={(e) => setDefaultCity(e.target.value)}
            placeholder="Enter city name"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#F79A20]"
          />
        </div>
      </div>

      {/* Brand */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <span className="block text-sm font-medium text-grayish">Brand</span>
          <input
            type="text"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            placeholder="Enter your brand"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#F79A20]"
          />
        </div>
      </div>

      {/* Monitoring Section */}
      <div className="space-y-3">
        <span className="block text-sm font-medium text-grayish">
          Monitoring
        </span>

        <div className="flex flex-col gap-3">
          <InlineStack gap="200" blockAlign="center">
            <GlobalSwitch
              id="stock-monitoring"
              checked={isChecked.stockMonitoring}
              label="Stock Monitoring"
              onChange={() =>
                setIsChecked({
                  ...isChecked,
                  stockMonitoring: !isChecked.stockMonitoring,
                })
              }
              labelDirection="right"
            />
            <FormText
              text=""
              infoText="Monitor stock levels and automatically update inventory."
            />
          </InlineStack>

          <InlineStack gap="200" blockAlign="center">
            <GlobalSwitch
              id="price-monitoring"
              checked={isChecked.priceMonitoring}
              label="Price Monitoring"
              onChange={() =>
                setIsChecked({
                  ...isChecked,
                  priceMonitoring: !isChecked.priceMonitoring,
                })
              }
              labelDirection="right"
            />
            <FormText
              text=""
              infoText="Monitor price changes from the supplier."
            />
          </InlineStack>

          <InlineStack gap="200" blockAlign="center">
            <GlobalSwitch
              id="auto-order"
              checked={isChecked.autoOrder}
              label="Auto Order"
              onChange={() =>
                setIsChecked({
                  ...isChecked,
                  autoOrder: !isChecked.autoOrder,
                })
              }
              labelDirection="right"
            />
            <FormText
              text=""
              infoText="Automatically place orders when stock is low."
            />
          </InlineStack>

          <InlineStack gap="200" blockAlign="center">
            <GlobalSwitch
              id="auto-relist"
              checked={isChecked.autoRelist}
              label="Auto Relist"
              onChange={() =>
                setIsChecked({
                  ...isChecked,
                  autoRelist: !isChecked.autoRelist,
                })
              }
              labelDirection="right"
            />
            <FormText
              text=""
              infoText="Automatically relist products when they expire."
            />
          </InlineStack>
        </div>
      </div>
    </BlockStack>
  );
}
