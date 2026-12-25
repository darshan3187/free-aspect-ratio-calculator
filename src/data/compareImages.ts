export interface CompareImageMeta {
  src: string;
  og: string;
  alt: string;
  caption: string;
}

export const COMPARE_IMAGES: Record<string, CompareImageMeta> = {
  "16-9-vs-4-3": {
    "src": "/images/compare/16-9-vs-4-3.svg",
    "og": "/images/compare/og/16-9-vs-4-3.png",
    "alt": "Side-by-side diagram comparing 16:9 widescreen and 4:3 standard aspect ratio frames",
    "caption": "16:9 widescreen extends 33% wider than 4:3 at the same vertical height, ideal for video and modern monitors."
  },
  "16-9-vs-21-9": {
    "src": "/images/compare/16-9-vs-21-9.svg",
    "og": "/images/compare/og/16-9-vs-21-9.png",
    "alt": "Side-by-side comparison of 16:9 widescreen and 21:9 ultrawide monitor proportions",
    "caption": "A 3440×1440 ultrawide (21:9) monitor delivers 34% more horizontal width than 2560×1440 (16:9)."
  },
  "1080p-vs-1440p": {
    "src": "/images/compare/1080p-vs-1440p.svg",
    "og": "/images/compare/og/1080p-vs-1440p.png",
    "alt": "Scale comparison between 1080p Full HD (2.07 MP) and 1440p QHD (3.69 MP) resolutions",
    "caption": "Both share the 16:9 aspect ratio, but 1440p delivers 1.78× the pixel count and sharper text on 27\" monitors."
  },
  "1440p-vs-4k": {
    "src": "/images/compare/1440p-vs-4k.svg",
    "og": "/images/compare/og/1440p-vs-4k.png",
    "alt": "Scale comparison between 1440p QHD (3.69 MP) and 4K UHD (8.29 MP) resolutions",
    "caption": "4K UHD packs 8.29 million pixels—2.25× more than 1440p—yielding ultra-crisp 163 PPI on a 27-inch screen."
  },
  "portrait-vs-landscape": {
    "src": "/images/compare/portrait-vs-landscape.svg",
    "og": "/images/compare/og/portrait-vs-landscape.png",
    "alt": "Diagram comparing 16:9 landscape horizontal video versus 9:16 portrait vertical video",
    "caption": "Portrait 9:16 and Landscape 16:9 contain the same 2.07M pixels rotated 90° for phone vs TV screens."
  },
  "instagram-post-vs-reel": {
    "src": "/images/compare/instagram-post-vs-reel.svg",
    "og": "/images/compare/og/instagram-post-vs-reel.png",
    "alt": "Comparison of Instagram 4:5 portrait feed post (1080x1350) versus 9:16 Reel (1080x1920)",
    "caption": "Instagram 4:5 maximizes static feed height, while 9:16 fills 100% of the vertical smartphone screen for Reels."
  }
};
