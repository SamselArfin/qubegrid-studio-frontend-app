"use client";

import React from "react";
import { MOCK_PRODUCTS } from "@/data/mockTheme";
import { FeaturedProductsSettings, PreviewMode, Product } from "@/types/theme";

interface PreviewProductsProps {
  settings: FeaturedProductsSettings;
  previewMode: PreviewMode;
  onAddToCart: (product: Product) => void;
}

export default function PreviewProducts({
  settings,
  previewMode,
  onAddToCart,
}: PreviewProductsProps) {
  if (!settings.enabled) return null;

  const allProducts = [...MOCK_PRODUCTS, ...(settings.customProducts ?? [])];
  const products = allProducts
    .filter((p) => settings.selectedProductIds.includes(p.id))
    .slice(0, settings.productCount);

  return (
    <section id="products" className="px-6 py-12">
      <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">
        {settings.heading || "Featured Products"}
      </h2>

      {products.length === 0 ? (
        <p className="text-center text-sm text-gray-500">
          No products selected.
        </p>
      ) : (
        <div
          className={`grid gap-5 ${
            previewMode === "mobile"
              ? "grid-cols-1"
              : "grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-xl border border-gray-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="overflow-hidden bg-gray-100">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <span
                  className="text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: "var(--theme-secondary)" }}
                >
                  {product.category}
                </span>
                <h3 className="mt-1 truncate text-sm font-semibold text-gray-900">
                  {product.name}
                </h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-base font-bold text-gray-900">
                    ${product.price.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-all hover:opacity-90 active:scale-[0.98]"
                    style={{ backgroundColor: "var(--theme-primary)" }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
