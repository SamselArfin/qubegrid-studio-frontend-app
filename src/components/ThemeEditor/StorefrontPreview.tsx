"use client";

import React, { useState } from "react";
import { PreviewMode, Product, SectionKey, ThemeConfig } from "@/types/theme";
import PreviewHeader, { CartItem } from "./preview/PreviewHeader";
import PreviewHero from "./preview/PreviewHero";
import PreviewProducts from "./preview/PreviewProducts";
import PreviewFooter from "./preview/PreviewFooter";

interface StorefrontPreviewProps {
  theme: ThemeConfig;
  previewMode: PreviewMode;
}

export default function StorefrontPreview({
  theme,
  previewMode,
}: StorefrontPreviewProps) {
  const { general, header, hero, featuredProducts, footer, sectionOrder } =
    theme;
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const renderSection = (key: SectionKey) => {
    if (key === "hero") return <PreviewHero key="hero" hero={hero} />;
    if (key === "featuredProducts") {
      return (
        <PreviewProducts
          key="featuredProducts"
          settings={featuredProducts}
          previewMode={previewMode}
          onAddToCart={addToCart}
        />
      );
    }
    if (key === "footer") {
      return (
        <PreviewFooter
          key="footer"
          storeName={general.storeName}
          footer={footer}
        />
      );
    }
    return null;
  };

  return (
    <div
      className="mx-auto max-w-full overflow-hidden rounded-xl border border-gray-200/90 bg-white shadow-lg transition-all duration-300"
      style={
        {
          width: previewMode === "mobile" ? "375px" : "100%",
          fontFamily: general.font,
          "--theme-primary": general.primaryColor,
          "--theme-secondary": general.secondaryColor,
        } as React.CSSProperties
      }
    >
      <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50/80 px-4 py-2 text-[11px] font-medium text-gray-500">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>Live Preview</span>
        </div>
        <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-gray-600 border border-gray-200/80">
          {previewMode === "mobile" ? "Mobile • 375px" : "Desktop • 100%"}
        </span>
      </div>

      <PreviewHeader
        storeName={general.storeName}
        header={header}
        cart={cart}
        onRemoveFromCart={removeFromCart}
      />

      <div>{sectionOrder.map((key) => renderSection(key))}</div>
    </div>
  );
}
