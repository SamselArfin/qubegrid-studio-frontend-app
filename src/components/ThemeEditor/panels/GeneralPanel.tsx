"use client";

import React from "react";
import { FontOption, GeneralSettings } from "@/types/theme";

interface GeneralPanelProps {
  data: GeneralSettings;
  onChange: (patch: Partial<GeneralSettings>) => void;
}

const FONT_OPTIONS: FontOption[] = [
  "Poppins",
  "Inter",
  "Montserrat",
  "DM Sans",
  "Roboto",
];

export default function GeneralPanel({ data, onChange }: GeneralPanelProps) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1.5">
          Store Name
        </label>
        <input
          type="text"
          value={data.storeName}
          onChange={(e) => onChange({ storeName: e.target.value })}
          placeholder="Enter store name"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1.5">
            Primary Color
          </label>
          <div className="flex items-center gap-2 rounded-md border border-gray-300 px-2.5 py-1.5">
            <input
              type="color"
              value={data.primaryColor}
              onChange={(e) => onChange({ primaryColor: e.target.value })}
              className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
            />
            <input
              type="text"
              value={data.primaryColor}
              onChange={(e) => onChange({ primaryColor: e.target.value })}
              className="w-full text-xs font-mono text-gray-700 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1.5">
            Secondary Color
          </label>
          <div className="flex items-center gap-2 rounded-md border border-gray-300 px-2.5 py-1.5">
            <input
              type="color"
              value={data.secondaryColor}
              onChange={(e) => onChange({ secondaryColor: e.target.value })}
              className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
            />
            <input
              type="text"
              value={data.secondaryColor}
              onChange={(e) => onChange({ secondaryColor: e.target.value })}
              className="w-full text-xs font-mono text-gray-700 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1.5">
          Font Family
        </label>
        <select
          value={data.font}
          onChange={(e) => onChange({ font: e.target.value as FontOption })}
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        >
          {FONT_OPTIONS.map((font) => (
            <option key={font} value={font}>
              {font}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
