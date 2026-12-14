"use client";

import React from "react";
import { HeroSettings } from "@/types/theme";
import { Upload } from "lucide-react";

interface HeroPanelProps {
  data: HeroSettings;
  onChange: (patch: Partial<HeroSettings>) => void;
}

export default function HeroPanel({ data, onChange }: HeroPanelProps) {
  const handleBgUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange({ backgroundImageUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-md border border-gray-200 p-3">
        <span className="text-xs font-medium text-gray-700">
          Enable Hero Section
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
          Heading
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
          Subheading
        </label>
        <textarea
          rows={3}
          value={data.subheading}
          onChange={(e) => onChange({ subheading: e.target.value })}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1.5">
          Background Image URL
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={data.backgroundImageUrl}
            onChange={(e) => onChange({ backgroundImageUrl: e.target.value })}
            placeholder="https://..."
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
          <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-100">
            <Upload className="h-3.5 w-3.5" />
            Upload
            <input
              type="file"
              accept="image/*"
              onChange={handleBgUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1.5">
            Button Text
          </label>
          <input
            type="text"
            value={data.buttonText}
            onChange={(e) => onChange({ buttonText: e.target.value })}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1.5">
            Button URL
          </label>
          <input
            type="text"
            value={data.buttonUrl}
            onChange={(e) => onChange({ buttonUrl: e.target.value })}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
