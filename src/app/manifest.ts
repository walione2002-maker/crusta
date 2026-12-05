import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Crusta — Every Bite Has Crust.",
    short_name: "Crusta",
    description:
      "Karachi cloud kitchen serving smashed beef burgers, crispy chicken, wraps, custom subs, pasta bowls, and loaded fries.",
    start_url: "/",
    display: "standalone",
    background_color: "#070709",
    theme_color: "#ff7a2f",
    orientation: "portrait",
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
