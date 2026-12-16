"use client";

import React from "react";
import { FooterSettings } from "@/types/theme";

interface PreviewFooterProps {
  storeName: string;
  footer: FooterSettings;
}

export default function PreviewFooter({
  storeName,
  footer,
}: PreviewFooterProps) {
  return (
    <footer
      id="footer"
      className="border-t border-gray-200 bg-gray-900 px-6 py-10 text-white"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div className="max-w-sm">
          <p
            className="text-base font-bold"
            style={{ color: "var(--theme-secondary)" }}
          >
            {storeName}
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
