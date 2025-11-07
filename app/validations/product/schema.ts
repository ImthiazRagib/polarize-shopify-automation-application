import * as yup from "yup";

export const productDetailsSchema = yup.object({
  // Product Tab fields
  title: yup
    .string()
    .required("Title is required")
    .max(80, "Title must be 80 characters or less"),
  tags: yup.array().of(yup.string()).default([]),
  category: yup.object({
    label: yup.string().required(),
    value: yup.string().required(),
  }).nullable(),
  shippingMethod: yup.object({
    label: yup.string().required(),
    value: yup.string().required(),
  }).nullable(),
  paymentPolicy: yup.object({
    label: yup.string().required(),
    value: yup.string().required(),
  }).nullable(),
  shippingPolicy: yup.object({
    label: yup.string().required(),
    value: yup.string().required(),
  }).nullable(),
  returnPolicy: yup.object({
    label: yup.string().required(),
    value: yup.string().required(),
  }).nullable(),
  pricingStrategy: yup.object({
    label: yup.string().required(),
    value: yup.string().required(),
  }).nullable(),
  countryLocation: yup.object({
    label: yup.string().required(),
    value: yup.string().required(),
  }).nullable(),
  defaultCity: yup.string(),
  brand: yup.string(),
  useDynamicPolicies: yup.boolean().default(false),

  // Monitoring fields
  stockMonitoring: yup.boolean().default(false),
  priceMonitoring: yup.boolean().default(false),
  autoOrder: yup.boolean().default(false),
  autoRelist: yup.boolean().default(false),

  // Description
  descriptionText: yup.string().default(""),
  template: yup.object({
    label: yup.string().required(),
    value: yup.string().required(),
  }).nullable(),

  // Item Specifications
  itemSpecifications: yup.array().of(
    yup.object({
      id: yup.string().required(),
      key: yup.string().required("Key is required"),
      value: yup.string().required("Value is required"),
    })
  ).default([]),

  // Images
  images: yup.array().of(
    yup.object({
      _id: yup.string().required(),
      selected: yup.boolean().default(false),
    })
  ).default([]),

  // Variants
  variants: yup.array().of(
    yup.object({
      _id: yup.string().required(),
      selected: yup.boolean().default(false),
    })
  ).default([]),
});

export type ProductDetailsFormValues = yup.InferType<typeof productDetailsSchema>;
