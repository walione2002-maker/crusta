"use client";

import React, { useState } from "react";
import { type CategoryId } from "@/data/menu";
import { HeroSection } from "@/components/home/HeroSection";
import { CravingStrip } from "@/components/home/CravingStrip";
import { SignaturesBento } from "@/components/home/SignaturesBento";
import { SubBuilderSpotlight } from "@/components/home/SubBuilderSpotlight";
import { MenuExplorer } from "@/components/home/MenuExplorer";
import { StoryShowcase } from "@/components/home/StoryShowcase";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | "all">(
    "all"
  );

  const jumpToMenuCategory = (category: CategoryId | "all") => {
    setActiveCategory(category);
    const el = document.getElementById("menu-explorer");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <HeroSection onExploreMenuClick={() => jumpToMenuCategory("all")} />
      <CravingStrip onSelectCategory={(cat) => jumpToMenuCategory(cat)} />
      <SignaturesBento />
      <SubBuilderSpotlight />
      <MenuExplorer
        activeCategory={activeCategory}
        onChangeCategory={setActiveCategory}
      />
      <StoryShowcase />
    </>
  );
}
