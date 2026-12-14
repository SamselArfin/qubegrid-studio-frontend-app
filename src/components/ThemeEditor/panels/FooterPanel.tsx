"use client";

import React from "react";
import { FooterSettings, SocialLink } from "@/types/theme";
import { Plus, Trash2 } from "lucide-react";

interface FooterPanelProps {
  data: FooterSettings;
  onChange: (patch: Partial<FooterSettings>) => void;
}

export default function FooterPanel({ data, onChange }: FooterPanelProps) {
  const addSocialLink = () => {
    const next: SocialLink = {
      id: `soc-${Date.now()}`,
      platform: "Instagram",
      url: "https://instagram.com",
    };
    onChange({ socialLinks: [...data.socialLinks, next] });
  };

  const updateSocialLink = (id: string, patch: Partial<SocialLink>) => {
    onChange({
      socialLinks: data.socialLinks.map((link) =>
        link.id === id ? { ...link, ...patch } : link
      ),
    });
  };

  const removeSocialLink = (id: string) => {
    onChange({
      socialLinks: data.socialLinks.filter((link) => link.id !== id),
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1.5">
          Footer Description
        </label>
        <textarea
          rows={3}
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-medium text-gray-700">
            Social Media Links
          </label>
          <button
            type="button"
            onClick={addSocialLink}
            className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600 hover:bg-blue-100"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </button>
        </div>

        <div className="space-y-2">
          {data.socialLinks.map((link) => (
            <div
              key={link.id}
              className="flex items-center gap-2 rounded-md border border-gray-200 p-2"
            >
              <input
                type="text"
                value={link.platform}
                onChange={(e) =>
                  updateSocialLink(link.id, { platform: e.target.value })
                }
                placeholder="Platform"
                className="w-1/3 rounded border border-gray-300 px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
              />
              <input
                type="text"
                value={link.url}
                onChange={(e) =>
                  updateSocialLink(link.id, { url: e.target.value })
                }
                placeholder="URL"
                className="w-2/3 rounded border border-gray-300 px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => removeSocialLink(link.id)}
                className="p-1 text-gray-400 hover:text-red-500"
                aria-label="Remove social link"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1.5">
          Copyright Text
        </label>
        <input
          type="text"
          value={data.copyrightText}
          onChange={(e) => onChange({ copyrightText: e.target.value })}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>
    </div>
  );
}
