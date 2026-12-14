"use client";

import React, { useState } from "react";
import {
  GripVertical,
  Monitor,
  PanelLeftClose,
  PanelLeftOpen,
  Redo2,
  RotateCcw,
  Smartphone,
  Undo2,
} from "lucide-react";
import { useThemeEditor } from "@/hooks/useThemeEditor";
import { EditorTab, PreviewMode, SectionKey } from "@/types/theme";
import GeneralPanel from "./panels/GeneralPanel";
import HeaderPanel from "./panels/HeaderPanel";
import HeroPanel from "./panels/HeroPanel";
import FeaturedProductsPanel from "./panels/FeaturedProductsPanel";
import FooterPanel from "./panels/FooterPanel";
import StorefrontPreview from "./StorefrontPreview";

const TABS: { id: EditorTab; label: string }[] = [
  { id: "general", label: "General" },
  { id: "header", label: "Header" },
  { id: "hero", label: "Hero Section" },
  { id: "featuredProducts", label: "Featured Products" },
  { id: "footer", label: "Footer" },
];

const SECTION_LABELS: Record<SectionKey, string> = {
  hero: "Hero Section",
  featuredProducts: "Featured Products",
  footer: "Footer",
};

export default function ThemeCustomizerDashboard() {
  const {
    theme,
    updateSection,
    reorderSections,
    undo,
    redo,
    resetTheme,
    canUndo,
    canRedo,
  } = useThemeEditor();

  const [activeTab, setActiveTab] = useState<EditorTab>("general");
  const [previewMode, setPreviewMode] = useState<PreviewMode>("desktop");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [draggedKey, setDraggedKey] = useState<SectionKey | null>(null);

  const handleDrop = (targetKey: SectionKey) => {
    if (!draggedKey || draggedKey === targetKey) return;
    const nextOrder = [...theme.sectionOrder];
    const fromIdx = nextOrder.indexOf(draggedKey);
    const toIdx = nextOrder.indexOf(targetKey);
    nextOrder.splice(fromIdx, 1);
    nextOrder.splice(toIdx, 0, draggedKey);
    reorderSections(nextOrder);
    setDraggedKey(null);
  };

  return (
    <div className="flex h-screen flex-col bg-gray-100 text-gray-900">
      {/* Top Toolbar */}
      <header className="flex shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 py-2.5 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            title={sidebarOpen ? "Close sidebar" : "Open sidebar"}
            className="cursor-pointer rounded-md border border-gray-200 p-1.5 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="h-4 w-4" />
            ) : (
              <PanelLeftOpen className="h-4 w-4" />
            )}
          </button>
          <span className="text-base font-bold tracking-tight text-[#EA7300]">
            QubeGrid Studio
          </span>
          <span className="hidden rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-600 sm:inline-block">
            Theme Customizer
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Undo / Redo */}
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            title="Undo"
            className="cursor-pointer rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Undo2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={redo}
            disabled={!canRedo}
            title="Redo"
            className="cursor-pointer rounded-md border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Redo2 className="h-4 w-4" />
          </button>

          {/* Desktop / Mobile Toggle */}
          <div className="ml-2 flex rounded-md border border-gray-200 bg-gray-50 p-0.5">
            <button
              type="button"
              onClick={() => setPreviewMode("desktop")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                previewMode === "desktop"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode("mobile")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                previewMode === "mobile"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              Mobile
            </button>
          </div>

          {/* Reset */}
          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="ml-2 inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </header>

      {/* Main Split Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Customization Panel (Collapsible) */}
        <aside
          className={`flex shrink-0 flex-col border-r border-gray-200 bg-white transition-all duration-300 overflow-hidden ${
            sidebarOpen ? "w-full max-w-sm opacity-100" : "w-0 border-r-0 opacity-0"
          }`}
        >
          {/* Tabs */}
          <div className="flex flex-wrap gap-1 border-b border-gray-200 p-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-[#1677FF] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Active Panel Form */}
          <div className="flex-1 overflow-y-auto p-4">
            {activeTab === "general" && (
              <GeneralPanel
                data={theme.general}
                onChange={(patch) => updateSection("general", patch)}
              />
            )}
            {activeTab === "header" && (
              <HeaderPanel
                data={theme.header}
                onChange={(patch) => updateSection("header", patch)}
              />
            )}
            {activeTab === "hero" && (
              <HeroPanel
                data={theme.hero}
                onChange={(patch) => updateSection("hero", patch)}
              />
            )}
            {activeTab === "featuredProducts" && (
              <FeaturedProductsPanel
                data={theme.featuredProducts}
                onChange={(patch) => updateSection("featuredProducts", patch)}
              />
            )}
            {activeTab === "footer" && (
              <FooterPanel
                data={theme.footer}
                onChange={(patch) => updateSection("footer", patch)}
              />
            )}

            {/* Drag-and-Drop Section Reorder */}
            <div className="mt-6 border-t border-gray-200 pt-4">
              <p className="mb-2 text-xs font-medium text-gray-700">
                Section Order (Drag to Reorder)
              </p>
              <div className="space-y-1.5">
                {theme.sectionOrder.map((key) => (
                  <div
                    key={key}
                    draggable
                    onDragStart={() => setDraggedKey(key)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDrop(key)}
                    className="flex cursor-grab items-center gap-2 rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-700 active:cursor-grabbing"
                  >
                    <GripVertical className="h-3.5 w-3.5 text-gray-400" />
                    {SECTION_LABELS[key]}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Right Live Storefront Preview */}
        <main className="flex-1 overflow-y-auto bg-gray-100 p-6">
          <StorefrontPreview theme={theme} previewMode={previewMode} />
        </main>
      </div>

      {/* Confirmation Dialog before discarding changes */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-lg bg-white p-5 shadow-lg">
            <h3 className="text-base font-semibold text-gray-900">
              Discard Changes?
            </h3>
            <p className="mt-1.5 text-xs text-gray-600">
              This will reset all theme customizations back to the default
              settings.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="cursor-pointer rounded-md border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  resetTheme();
                  setShowResetConfirm(false);
                }}
                className="cursor-pointer rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
              >
                Reset Theme
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
