/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";

export default function ProductForm() {
  const [formData] = useState({
    title:
      "Portauovo Blu Ceramica Pezzo Unico Handmade Le Ceramiche Del Castello Pezzo Unic",
    category: "Vasi",
    tags: [
      "Casa e cucina",
      "Vasellame",
      "Bicchieri e cristalli",
      "Tazze e piattini",
    ],
    shippingMethod: "Softcare Express",
    paymentPolicy: "eBay payments",
    returnPolicy: "Return",
    shippingPolicy: "3–5 giorni",
    pricingStrategy: "Default Pricing Strategy",
    country: "Italy",
    city: "Roma",
    brand: "",
    stockMonitoring: true,
    priceMonitoring: true,
    autoOrder: false,
    autoRelist: true,
  });

  return (
    <div className="flex flex-col gap-4 py-4">
      {/* Title Section */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-semibold">Title (80/80)</span>
        <input
          type="text"
          value={formData.title}
          readOnly
          className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm"
        />
      </div>

      {/* Category & Shipping */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <span className="font-semibold block mb-1">Category</span>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>{formData.category}</option>
          </select>
        </div>
        <div>
          <span className="font-semibold block mb-1">Shipping Methods</span>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>{formData.shippingMethod}</option>
          </select>
        </div>
      </div>

      {/* Tags */}
      <div>
        <span className="font-semibold block mb-2">Tags</span>
        <div className="flex flex-wrap gap-2 border border-gray-300 rounded-md p-2 bg-gray-50">
          {formData.tags.map((tag) => (
            <span
              key={tag}
              className="bg-gray-200 text-gray-700 text-sm px-3 py-1 rounded-full flex items-center gap-1"
            >
              {tag} <span className="cursor-pointer text-gray-500">✕</span>
            </span>
          ))}
        </div>
      </div>

      {/* Use Dynamic Policies */}
      <div className="flex items-center gap-3">
        <span className="font-semibold">
          Use Dynamic Policies (Shipping, Payment, Returns)
        </span>
        <span className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" className="sr-only peer" />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-blue-600"></div>
          <div className="absolute left-[2px] top-[2px] bg-white w-5 h-5 rounded-full transition-transform peer-checked:translate-x-full"></div>
        </span>
      </div>

      {/* Payment & Shipping Policy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <span className="font-semibold block mb-1">Payment Policy</span>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>{formData.paymentPolicy}</option>
          </select>
        </div>
        <div>
          <span className="font-semibold block mb-1">Shipping Policy</span>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>{formData.shippingPolicy}</option>
          </select>
        </div>
      </div>

      {/* Return & Pricing Strategy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <span className="font-semibold block mb-1">Return Policy</span>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>{formData.returnPolicy}</option>
          </select>
        </div>
        <div>
          <span className="font-semibold block mb-1">Pricing Strategy</span>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>{formData.pricingStrategy}</option>
          </select>
        </div>
      </div>

      {/* Country & City */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <span className="font-semibold block mb-1">Country Location</span>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>{formData.country}</option>
          </select>
        </div>
        <div>
          <span className="font-semibold block mb-1">Default City</span>
          <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>{formData.city}</option>
          </select>
        </div>
      </div>

      {/* Brand */}
      <div>
        <span className="font-semibold block mb-1">Brand</span>
        <input
          type="text"
          placeholder="Enter your brand"
          value={formData.brand}
          readOnly
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
        />
      </div>

      {/* Monitoring Section */}
      <div>
        <span className="font-semibold block mb-2">Monitoring</span>
        <div className="flex flex-col gap-3">
          {[
            { name: "Stock Monitoring", key: "stockMonitoring" },
            { name: "Price Monitoring", key: "priceMonitoring" },
            { name: "Auto Order", key: "autoOrder" },
            { name: "Auto Relist", key: "autoRelist" },
          ].map(({ name, key }) => (
            <span key={key} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                // checked={formData[key] as any}
                checked={false}
                readOnly
                className="w-4 h-4 accent-blue-600"
              />
              <span className="text-sm">{name}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
