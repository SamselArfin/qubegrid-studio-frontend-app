"use client";

import React, { useState } from "react";
import { ShoppingCart, X } from "lucide-react";
import { MOCK_PRODUCTS } from "@/data/mockTheme";
import { PreviewMode, Product, SectionKey, ThemeConfig } from "@/types/theme";

interface CartItem {
  product: Product;
  quantity: number;
}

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
  const [cartOpen, setCartOpen] = useState(false);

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

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const selectedProducts = MOCK_PRODUCTS.filter((p) =>
    featuredProducts.selectedProductIds.includes(p.id)
  ).slice(0, featuredProducts.productCount);

  const renderSection = (key: SectionKey) => {
    if (key === "hero") {
      if (!hero.enabled) return null;
      return (
        <section
          key="hero"
          className="relative flex min-h-[320px] items-center justify-center bg-gray-900 px-6 py-16 text-center text-white"
          style={{
            backgroundImage: hero.backgroundImageUrl
              ? `linear-gradient(rgba(0,0,0,0.52), rgba(0,0,0,0.52)), url(${hero.backgroundImageUrl})`
              : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="max-w-xl space-y-4">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {hero.heading || "Hero Heading"}
            </h1>
            <p className="text-sm text-white/85 sm:text-base">
              {hero.subheading}
            </p>
            {hero.buttonText && (
              <div className="pt-2">
                <a
                  href={hero.buttonUrl || "#"}
                  className="inline-block cursor-pointer rounded-lg px-7 py-3 text-sm font-semibold text-white shadow-md transition-all hover:opacity-90 hover:shadow-lg active:scale-[0.98]"
                  style={{ backgroundColor: "var(--theme-primary)" }}
                >
                  {hero.buttonText}
                </a>
              </div>
            )}
          </div>
        </section>
      );
    }

    if (key === "featuredProducts") {
      if (!featuredProducts.enabled) return null;
      return (
        <section key="featuredProducts" id="products" className="px-6 py-12">
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">
            {featuredProducts.heading || "Featured Products"}
          </h2>
          {selectedProducts.length === 0 ? (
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
              {selectedProducts.map((product) => (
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
                        onClick={() => addToCart(product)}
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

    if (key === "footer") {
      return (
        <footer
          key="footer"
          id="footer"
          className="border-t border-gray-200 bg-gray-900 px-6 py-10 text-white"
        >
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div className="max-w-sm">
              <p
                className="text-base font-bold"
                style={{ color: "var(--theme-secondary)" }}
              >
                {general.storeName}
              </p>
              <p className="mt-1 text-xs text-gray-400">{footer.description}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {footer.socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-gray-300 hover:text-white transition-colors"
                >
                  {link.platform}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-6 border-t border-gray-800 pt-4 text-center text-xs text-gray-500">
            {footer.copyrightText}
          </div>
        </footer>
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
      {/* Browser Frame Bar */}
      <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-4 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="rounded-md bg-white px-3 py-0.5 text-[11px] font-medium text-gray-500 border border-gray-200/80">
          {general.storeName
            ? `${general.storeName.toLowerCase().replace(/\s+/g, "-")}.qubegrid.app`
            : "store.qubegrid.app"}
        </div>
        <div className="w-10" />
      </div>
      {/* Announcement Bar */}
      {header.showAnnouncementBar && (
        <div
          className="px-4 py-1.5 text-center text-xs font-medium text-white"
          style={{ backgroundColor: "var(--theme-secondary)" }}
        >
          {header.announcementText}
        </div>
      )}

      {/* Storefront Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-2.5">
          {header.logoUrl ? (
            <img
              src={header.logoUrl}
              alt={general.storeName}
              className="h-8 w-auto object-contain"
            />
          ) : (
            <span
              className="text-lg font-bold"
              style={{ color: "var(--theme-primary)" }}
            >
              {general.storeName}
            </span>
          )}
        </div>

        <div className="flex items-center gap-4">
          <nav className="flex flex-wrap items-center gap-4">
            {header.navItems.map((item) => (
              <a
                key={item.id}
                href={item.url || "#"}
                className="text-xs font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="relative">
            <button
              type="button"
              onClick={() => setCartOpen((prev) => !prev)}
              className="relative inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Open cart"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              <span>Cart</span>
              {totalItems > 0 && (
                <span
                  className="flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white"
                  style={{ backgroundColor: "var(--theme-primary)" }}
                >
                  {totalItems}
                </span>
              )}
            </button>

            {cartOpen && (
              <div className="absolute right-0 top-9 z-30 w-64 rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
                <div className="mb-2 flex items-center justify-between border-b border-gray-100 pb-2">
                  <span className="text-xs font-semibold text-gray-900">
                    Cart ({totalItems})
                  </span>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="cursor-pointer text-gray-400 hover:text-gray-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                {cart.length === 0 ? (
                  <p className="py-4 text-center text-xs text-gray-500">
                    Your cart is empty.
                  </p>
                ) : (
                  <>
                    <div className="max-h-44 space-y-2 overflow-y-auto">
                      {cart.map((item) => (
                        <div
                          key={item.product.id}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium text-gray-800">
                              {item.product.name}
                            </p>
                            <p className="text-[11px] text-gray-500">
                              {item.quantity} × ${item.product.price.toFixed(2)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.product.id)}
                            className="cursor-pointer text-gray-400 hover:text-red-500"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2.5 flex items-center justify-between border-t border-gray-100 pt-2 text-xs font-bold text-gray-900">
                      <span>Total</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Dynamic Ordered Sections */}
      <div>{sectionOrder.map((key) => renderSection(key))}</div>
    </div>
  );
}
