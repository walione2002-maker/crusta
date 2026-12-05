import type { Metadata } from "next";
import { SubBuilderStudio } from "@/components/ordering/SubBuilderStudio";

export const metadata: Metadata = {
  title: "Build Your Own Sub — Crusta Karachi",
  description:
    "Your Sub. Your Rules. Customize your toasted sub bun, chicken filling, fresh veggies, signature sauces & toppings from Rs. 425 (15% tax included).",
};

export default function BuildYourOwnSubPage() {
  return <SubBuilderStudio />;
}
