"use client";

import React from "react";
import { HeroSettings } from "@/types/theme";

export default function PreviewHero({ hero }: { hero: HeroSettings }) {
  if (!hero.enabled) return null;

  return (
    <section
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
        <p className="text-sm text-white/85 sm:text-base">{hero.subheading}</p>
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
