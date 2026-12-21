import type { MetadataRoute } from "next";
import { siteContent } from "../site-content";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "360 Scholar Research & Learning",
    short_name: "360 Scholar",
    description: siteContent.seo.description,
    start_url: "/",
    display: "browser",
    background_color: "#f6f4ed",
    theme_color: "#0b1f3a",
    lang: "en-GB",
    icons: [
      {
        src: "/icon-48.png",
        sizes: "48x48",
        type: "image/png"
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png"
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png"
      }
    ]
  };
}
