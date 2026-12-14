"use client";

import React from "react";
import { HeaderSettings, NavItem } from "@/types/theme";
import { Plus, Trash2, Upload } from "lucide-react";

interface HeaderPanelProps {
  data: HeaderSettings;
  onChange: (patch: Partial<HeaderSettings>) => void;
}

export default function HeaderPanel({ data, onChange }: HeaderPanelProps) {
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange({ logoUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const addNavItem = () => {
    const next: NavItem = {
      id: `nav-${Date.now()}`,
      label: "New Link",
      url: "#",
    };
    onChange({ navItems: [...data.navItems, next] });
  };

  const updateNavItem = (id: string, patch: Partial<NavItem>) => {
    onChange({
      navItems: data.navItems.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    });
  };

  const removeNavItem = (id: string) => {
    onChange({
      navItems: data.navItems.filter((item) => item.id !== id),
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1.5">
          Logo URL
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={data.logoUrl}
            onChange={(e) => onChange({ logoUrl: e.target.value })}
            placeholder="https://example.com/logo.png"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
          <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-100">
            <Upload className="h-3.5 w-3.5" />
            Upload
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div className="rounded-md border border-gray-200 p-3 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-700">
            Show Announcement Bar
          </span>
          <input
            type="checkbox"
            checked={data.showAnnouncementBar}
            onChange={(e) =>
              onChange({ showAnnouncementBar: e.target.checked })
            }
            className="h-4 w-4 accent-blue-600 cursor-pointer"
          />
        </div>
        {data.showAnnouncementBar && (
          <input
            type="text"
            value={data.announcementText}
            onChange={(e) => onChange({ announcementText: e.target.value })}
            placeholder="Announcement message"
            className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none"
          />
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-medium text-gray-700">
            Navigation Menu Items
          </label>
          <button
            type="button"
            onClick={addNavItem}
            className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600 hover:bg-blue-100"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </button>
        </div>

        <div className="space-y-2">
          {data.navItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2 rounded-md border border-gray-200 p-2"
            >
              <input
                type="text"
                value={item.label}
                onChange={(e) =>
                  updateNavItem(item.id, { label: e.target.value })
                }
                placeholder="Label"
                className="w-1/2 rounded border border-gray-300 px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
              />
              <input
                type="text"
                value={item.url}
                onChange={(e) =>
                  updateNavItem(item.id, { url: e.target.value })
                }
                placeholder="URL"
                className="w-1/2 rounded border border-gray-300 px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => removeNavItem(item.id)}
                className="p-1 text-gray-400 hover:text-red-500"
                aria-label="Remove nav item"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
