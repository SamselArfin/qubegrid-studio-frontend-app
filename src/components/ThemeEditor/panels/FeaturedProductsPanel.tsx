"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { FeaturedProductsSettings, Product } from "@/types/theme";
import { MOCK_PRODUCTS } from "@/data/mockTheme";

interface FeaturedProductsPanelProps {
  data: FeaturedProductsSettings;
  onChange: (patch: Partial<FeaturedProductsSettings>) => void;
}

export default function FeaturedProductsPanel({
  data,
  onChange,
}: FeaturedProductsPanelProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("General");
  const [imageUrl, setImageUrl] = useState("");

  const allProducts = [...MOCK_PRODUCTS, ...(data.customProducts ?? [])];

  const toggleProduct = (id: string) => {
    const exists = data.selectedProductIds.includes(id);
    const nextIds = exists
      ? data.selectedProductIds.filter((pid) => pid !== id)
      : [...data.selectedProductIds, id];
    onChange({ selectedProductIds: nextIds });
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const newProd: Product = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      price: Number(price) || 49.99,
      category: category.trim() || "General",
      imageUrl:
        imageUrl.trim() ||
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    };
    onChange({
      customProducts: [...(data.customProducts ?? []), newProd],
      selectedProductIds: [...data.selectedProductIds, newProd.id],
    });
    setName("");
    setPrice("");
    setImageUrl("");
    setShowAdd(false);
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
          max={allProducts.length}
          value={data.productCount}
          onChange={(e) => onChange({ productCount: Number(e.target.value) })}
          className="w-full accent-blue-600 cursor-pointer"
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-xs font-medium text-gray-700">
            Select Products
          </label>
          <button
            type="button"
            onClick={() => setShowAdd((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600 hover:bg-blue-100"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Product
          </button>
        </div>

        {showAdd && (
          <form
            onSubmit={handleAddProduct}
            className="mb-3 space-y-2 rounded-md border border-gray-200 bg-gray-50 p-2.5"
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Product name"
              required
              className="w-full rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Price (e.g. 49.99)"
                className="w-full rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
              />
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Category"
                className="w-full rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Image URL (optional)"
              className="w-full rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full cursor-pointer rounded bg-[#1677FF] py-1.5 text-xs font-medium text-white hover:bg-[#1677FF]/90"
            >
              Save Product
            </button>
          </form>
        )}

        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {allProducts.map((product) => {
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
