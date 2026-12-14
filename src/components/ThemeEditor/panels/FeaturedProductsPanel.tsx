"use client";

import React from "react";
import { FeaturedProductsSettings } from "@/types/theme";
import { MOCK_PRODUCTS } from "@/data/mockTheme";

interface FeaturedProductsPanelProps {
  data: FeaturedProductsSettings;
  onChange: (patch: Partial<FeaturedProductsSettings>) => void;
}

export default function FeaturedProductsPanel({
  data,
  onChange,
}: FeaturedProductsPanelProps) {
  const toggleProduct = (id: string) => {
    const exists = data.selectedProductIds.includes(id);
    const nextIds = exists
      ? data.selectedProductIds.filter((pid) => pid !== id)
      : [...data.selectedProductIds, id];
    onChange({ selectedProductIds: nextIds });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-md border border-gray-200 p-3">
        <span className="text-xs font-medium text-gray-700">
          Enable Featured Products
        </span>
        <input
          type="checkbox"
          checked={data.enabled}
          onChange={(e) => onChange({ enabled: e.target.checked })}
          className="h-4 w-4 accent-blue-600 cursor-pointer"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1.5">
          Section Heading
        </label>
        <input
          type="text"
          value={data.heading}
          onChange={(e) => onChange({ heading: e.target.value })}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1.5">
          Number of Products to Display ({data.productCount})
        </label>
        <input
          type="range"
          min={1}
          max={MOCK_PRODUCTS.length}
          value={data.productCount}
          onChange={(e) => onChange({ productCount: Number(e.target.value) })}
          className="w-full accent-blue-600 cursor-pointer"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Select Products
        </label>
        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {MOCK_PRODUCTS.map((product) => {
            const checked = data.selectedProductIds.includes(product.id);
            return (
              <label
                key={product.id}
                className="flex items-center gap-3 rounded-md border border-gray-200 p-2 cursor-pointer hover:bg-gray-50"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleProduct(product.id)}
                  className="h-4 w-4 accent-blue-600"
                />
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-9 w-9 rounded object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-gray-800">
                    {product.name}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
