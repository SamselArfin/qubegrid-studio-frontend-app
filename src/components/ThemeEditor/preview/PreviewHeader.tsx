"use client";

import React, { useState } from "react";
import { ShoppingCart, X } from "lucide-react";
import { HeaderSettings, Product } from "@/types/theme";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface PreviewHeaderProps {
  storeName: string;
  header: HeaderSettings;
  cart: CartItem[];
  onRemoveFromCart: (id: string) => void;
}

export default function PreviewHeader({
  storeName,
  header,
  cart,
  onRemoveFromCart,
}: PreviewHeaderProps) {
  const [cartOpen, setCartOpen] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <>
      {header.showAnnouncementBar && (
        <div
          className="px-4 py-1.5 text-center text-xs font-medium text-white"
          style={{ backgroundColor: "var(--theme-secondary)" }}
        >
          {header.announcementText}
        </div>
      )}

      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-2.5">
          {header.logoUrl ? (
            <img
              src={header.logoUrl}
              alt={storeName}
              className="h-8 w-auto object-contain"
            />
          ) : (
            <span
              className="text-lg font-bold"
              style={{ color: "var(--theme-primary)" }}
            >
              {storeName}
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
                            onClick={() => onRemoveFromCart(item.product.id)}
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
    </>
  );
}
