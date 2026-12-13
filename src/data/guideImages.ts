/**
 * Unique bespoke SVG diagram metadata for every guide article.
 * Generated to ensure every guide has distinct visual differentiation,
 * descriptive alt text, and zero-CLS explicit dimensions (1200x630).
 */

export interface GuideImageMeta {
  src: string;
  alt: string;
  caption: string;
}

export const GUIDE_IMAGES: Record<string, GuideImageMeta> = {
  "what-is-aspect-ratio": {
    "src": "/images/guides/what-is-aspect-ratio.svg",
    "alt": "Proportional diagram comparing 16:9 widescreen, 4:3 standard, and 1:1 square aspect ratio frames",
    "caption": "Visual comparison of 16:9, 4:3, and 1:1 frames showing how aspect ratio defines shape rather than pixel size."
  },
  "how-to-calculate-aspect-ratio": {
    "src": "/images/guides/how-to-calculate-aspect-ratio.svg",
    "alt": "Step-by-step GCD calculation diagram reducing 1920 by 1080 pixels to a 16:9 aspect ratio",
    "caption": "Dividing both 1920px width and 1080px height by their Greatest Common Divisor (120) simplifies to 16:9."
  },
  "golden-ratio-aspect-ratio": {
    "src": "/images/guides/golden-ratio-aspect-ratio.svg",
    "alt": "Golden Ratio 1.618:1 rectangle diagram with Fibonacci subdivisions and golden spiral curve",
    "caption": "The Golden Rectangle (1.618:1) subdivided into progressive Fibonacci squares forming the Golden Spiral."
  },
  "history-of-aspect-ratios": {
    "src": "/images/guides/history-of-aspect-ratios.svg",
    "alt": "Timeline comparing historical aspect ratios from 4:3 Academy ratio to 16:9 HDTV and 2.39:1 CinemaScope",
    "caption": "Evolution of screen geometry from early 4:3 celluloid frames to modern 16:9 and 21:9 widescreen standards."
  },
  "pixel-dimensions-vs-aspect-ratio": {
    "src": "/images/guides/pixel-dimensions-vs-aspect-ratio.svg",
    "alt": "Nested rectangles showing 720p, 1080p, 1440p, and 4K UHD all maintaining the exact same 16:9 aspect ratio",
    "caption": "All four resolutions share an identical 16:9 aspect ratio while increasing total pixel area from 0.92 MP to 8.29 MP."
  },
  "common-screen-resolutions": {
    "src": "/images/guides/common-screen-resolutions.svg",
    "alt": "Resolution scaling chart comparing 8K UHD, 4K UHD, 1440p QHD, and 1080p Full HD pixel grids",
    "caption": "Relative pixel footprint showing 4K UHD (8.29M pixels) contains 4× the pixels of 1080p and 8K contains 16×."
  },
  "1080p-vs-1440p-vs-4k": {
    "src": "/images/guides/1080p-vs-1440p-vs-4k.svg",
    "alt": "Comparison of 1080p, 1440p, and 4K pixel counts and sharpness on desktop monitors",
    "caption": "1440p delivers 78% more pixels than 1080p, while 4K renders 400% of 1080p pixel load per frame."
  },
  "ultrawide-monitor-resolutions": {
    "src": "/images/guides/ultrawide-monitor-resolutions.svg",
    "alt": "Aspect ratio comparison between 16:9 widescreen, 21:9 UWQHD ultrawide, and 32:9 super ultrawide monitors",
    "caption": "Comparing horizontal pixel real estate: 21:9 adds 34% width over 16:9, while 32:9 equals two 16:9 displays side-by-side."
  },
  "ppi-and-dpi-explained": {
    "src": "/images/guides/ppi-and-dpi-explained.svg",
    "alt": "Formula diagram calculating Pixels Per Inch (PPI) using diagonal resolution and physical screen inches",
    "caption": "Pythagorean PPI calculation for a 27-inch 1440p monitor yielding 108.79 Pixels Per Inch."
  },
  "16-10-aspect-ratio-laptops": {
    "src": "/images/guides/16-10-aspect-ratio-laptops.svg",
    "alt": "Comparison of 16:10 productivity laptop aspect ratio versus 16:9 multimedia aspect ratio",
    "caption": "A 16:10 panel adds 11.1% more vertical pixels than 16:9 of identical width, ideal for code, docs, and timelines."
  },
  "best-aspect-ratio-for-youtube": {
    "src": "/images/guides/best-aspect-ratio-for-youtube.svg",
    "alt": "YouTube aspect ratio specs comparing 16:9 standard video, 9:16 Shorts, and 2560x1440 channel banner",
    "caption": "YouTube multi-format specs: 16:9 for desktop/TV players, 9:16 for mobile Shorts, and 1546×423 banner safe zone."
  },
  "best-aspect-ratio-for-instagram": {
    "src": "/images/guides/best-aspect-ratio-for-instagram.svg",
    "alt": "Instagram aspect ratio guide comparing 4:5 portrait feed post, 1:1 square grid, and 9:16 Reels",
    "caption": "4:5 Portrait (1080×1350) captures 25% more vertical mobile feed height than 1:1 Square (1080×1080)."
  },
  "best-aspect-ratio-for-tiktok": {
    "src": "/images/guides/best-aspect-ratio-for-tiktok.svg",
    "alt": "TikTok 9:16 vertical video frame (1080x1920) with top, bottom, and right-side UI safe zone margins",
    "caption": "TikTok 9:16 (1080×1920) safe zone map avoiding top search bar (150px), bottom caption area (380px), and right icons."
  },
  "best-aspect-ratio-for-facebook-ads": {
    "src": "/images/guides/best-aspect-ratio-for-facebook-ads.svg",
    "alt": "Facebook ad placement aspect ratios comparing 1:1 feed, 4:5 mobile, and 1.91:1 link ads",
    "caption": "Meta Ads Manager primary placements: 1:1/4:5 for Feed & Carousel, 1.91:1 for Link Preview, and 9:16 for Stories."
  },
  "best-aspect-ratio-for-linkedin-posts": {
    "src": "/images/guides/best-aspect-ratio-for-linkedin-posts.svg",
    "alt": "LinkedIn image aspect ratio specifications for square posts, 4:5 carousels, and 1128x191 company banners",
    "caption": "LinkedIn sizing standards from 4:5 mobile document carousels to 1128×191 company page banners."
  },
  "cinematic-aspect-ratios": {
    "src": "/images/guides/cinematic-aspect-ratios.svg",
    "alt": "Overlaid cinema aspect ratio framing comparison: IMAX 1.43:1, Academy Flat 1.85:1, and Anamorphic Scope 2.39:1",
    "caption": "Overlay of theatrical gates showing how 2.39:1 Scope widens the horizon while 1.43:1 IMAX expands vertically."
  },
  "letterboxing-and-pillarboxing": {
    "src": "/images/guides/letterboxing-and-pillarboxing.svg",
    "alt": "Three-panel diagram illustrating Letterboxing, Pillarboxing, and Windowboxing black bar artifacts",
    "caption": "Visual guide to Letterboxing (wide source on tall screen), Pillarboxing (4:3 on 16:9), and Windowboxing."
  },
  "open-gate-video-recording": {
    "src": "/images/guides/open-gate-video-recording.svg",
    "alt": "Open gate 3:2 camera sensor diagram showing simultaneous 16:9 horizontal and 9:16 vertical crop extraction",
    "caption": "Shooting 3:2 Open Gate utilizes 100% of the sensor height, enabling clean 16:9 and 9:16 reframing in post."
  },
  "anamorphic-lens-aspect-ratio": {
    "src": "/images/guides/anamorphic-lens-aspect-ratio.svg",
    "alt": "Anamorphic lens desqueeze diagram showing 2x horizontal expansion from 4:3 sensor to 2.39:1 Scope",
    "caption": "Multiplying native sensor aspect ratio by lens squeeze factor (e.g., 1.20×2.0 = 2.40:1) restores true geometry."
  },
  "frame-rates-and-aspect-ratios": {
    "src": "/images/guides/frame-rates-and-aspect-ratios.svg",
    "alt": "Production matrix pairing 24fps 2.39:1 cinema, 30fps 9:16 social, and 60fps 16:9 broadcast workflows",
    "caption": "Standard pairings of temporal frame rate (fps) and spatial aspect ratio across cinema, social, and gaming."
  },
  "how-aspect-ratio-affects-photography": {
    "src": "/images/guides/how-aspect-ratio-affects-photography.svg",
    "alt": "Comparison of 3:2 Full Frame DSLR sensor, 4:3 Micro Four Thirds sensor, and 16:9 video crop",
    "caption": "3:2 Full Frame sensors match 4×6 prints without cropping, while 4:3 sensors align with 8×10 / 16×20 frames."
  },
  "aspect-ratio-for-printing-photos": {
    "src": "/images/guides/aspect-ratio-for-printing-photos.svg",
    "alt": "Photo print aspect ratio chart comparing 3:2 (4x6), 5:7 (1.4:1), and 4:5 (8x10) print frames",
    "caption": "Printing a 3:2 camera file onto 8×10 (4:5) paper crops 16.7% of the horizontal width unless pre-composed."
  },
  "medium-format-aspect-ratios": {
    "src": "/images/guides/medium-format-aspect-ratios.svg",
    "alt": "Medium format photography aspect ratios comparing 6x4.5 (4:3), 6x6 (1:1), and 6x7 (5:4) film frames",
    "caption": "120 medium format frames: 6×4.5 (4:3), classic 6×6 square (1:1), and \"ideal format\" 6×7 (~5:4 / 8×10 match)."
  },
  "street-photography-aspect-ratio": {
    "src": "/images/guides/street-photography-aspect-ratio.svg",
    "alt": "Street photography framing comparison between 3:2 35mm rangefinder and 4:3 compact sensor geometry",
    "caption": "3:2 favors lateral motion and environmental context, while 4:3 provides tighter vertical subject balance."
  },
  "landscape-astrophotography-aspect-ratios": {
    "src": "/images/guides/landscape-astrophotography-aspect-ratios.svg",
    "alt": "Panoramic landscape stitching diagram showing vertical 3:2 frames combined into a 3:1 wide vista",
    "caption": "Stitching overlapping portrait 3:2 frames preserves vertical sky height while achieving ultra-wide 2:1–3:1 vistas."
  },
  "aspect-ratio-for-presentation-slides": {
    "src": "/images/guides/aspect-ratio-for-presentation-slides.svg",
    "alt": "Comparison of 16:9 widescreen presentation slides versus legacy 4:3 slide dimensions",
    "caption": "16:9 (13.33\" × 7.5\") is the universal standard for modern displays, Keynote, Google Slides, and Zoom sharing."
  },
  "web-banner-aspect-ratios": {
    "src": "/images/guides/web-banner-aspect-ratios.svg",
    "alt": "IAB standard web display banner aspect ratios: 728x90 Leaderboard, 300x250 Medium Rectangle, and 160x600 Skyscraper",
    "caption": "Proportional footprints of standard IAB display ad units used across Google Ads and programmatic networks."
  },
  "poster-design-aspect-ratios": {
    "src": "/images/guides/poster-design-aspect-ratios.svg",
    "alt": "Poster design aspect ratios comparing 18x24 (3:4), 24x36 (2:3), and 27x40 theatrical one-sheet",
    "caption": "Standard poster proportions: 18×24\" (3:4) for gallery art, 24×36\" (2:3) for retail, and 27×40\" for cinema."
  },
  "scalable-vector-svg-aspect-ratios": {
    "src": "/images/guides/scalable-vector-svg-aspect-ratios.svg",
    "alt": "SVG viewBox scaling diagram comparing preserveAspectRatio meet (contain) versus slice (cover)",
    "caption": "SVG preserveAspectRatio=\"xMidYMid meet\" fits the whole graphic inside, while \"slice\" fills and crops."
  },
  "book-cover-aspect-ratios": {
    "src": "/images/guides/book-cover-aspect-ratios.svg",
    "alt": "Book cover aspect ratios for Kindle KDP (1:1.6), 6x9 trade paperback (2:3), and 1:1 audiobook cover",
    "caption": "Publishing cover standards: 1:1.6 for Kindle e-books, 2:3 for 6×9\" print, and 1:1 for ACX/Audible audiobooks."
  },
  "best-aspect-ratio-for-mobile-apps": {
    "src": "/images/guides/best-aspect-ratio-for-mobile-apps.svg",
    "alt": "Mobile app viewport aspect ratios comparing 19.5:9 iPhone, 20:9 Android, and 4:3 iPad tablet",
    "caption": "Modern smartphones cluster around 19.5:9 to 20:9 tall viewports, while tablets remain near 4:3 or 16:10."
  },
  "best-aspect-ratio-for-websites": {
    "src": "/images/guides/best-aspect-ratio-for-websites.svg",
    "alt": "Responsive web hero banner aspect ratio comparison between 16:9 desktop and 4:5 mobile viewports",
    "caption": "Art-directing hero banners: wide 16:9–2.4:1 on desktop viewports and taller 4:5–1:1 on narrow mobile screens."
  },
  "css-aspect-ratio-eliminate-cls": {
    "src": "/images/guides/css-aspect-ratio-eliminate-cls.svg",
    "alt": "Cumulative Layout Shift diagram showing unreserved image jump versus reserved CSS aspect-ratio 16/9 box",
    "caption": "Setting CSS aspect-ratio: 16 / 9 reserves exact vertical space immediately, keeping CLS at 0.00."
  },
  "ui-card-grid-aspect-ratios": {
    "src": "/images/guides/ui-card-grid-aspect-ratios.svg",
    "alt": "UI card grid aspect ratios comparing 16:9 video thumbnails, 4:3 editorial cards, and 1:1 product tiles",
    "caption": "Enforcing a single card aspect-ratio per grid row prevents jagged heights across 16:9, 4:3, and 1:1 tiles."
  },
  "designing-for-ultrawide-web-ux": {
    "src": "/images/guides/designing-for-ultrawide-web-ux.svg",
    "alt": "Ultrawide 21:9 web layout diagram showing centered 1280px readable container inside 3440px viewport",
    "caption": "Keeping prose inside max-w-7xl (1280px) prevents excessive 200-character line lengths on 3440px monitors."
  },
  "paper-sizes-and-aspect-ratios": {
    "src": "/images/guides/paper-sizes-and-aspect-ratios.svg",
    "alt": "ISO 216 A-Series paper folding diagram showing 1:1.414 proportion preservation from A3 to A4 to A5",
    "caption": "Every ISO A-series sheet (A3, A4, A5) maintains a 1:√2 (1:1.414) ratio when folded in half."
  },
  "magazine-brochure-aspect-ratios": {
    "src": "/images/guides/magazine-brochure-aspect-ratios.svg",
    "alt": "Magazine single page versus two-page spread aspect ratio diagram showing gutter safe margin",
    "caption": "A two-page magazine spread doubles horizontal width (17×11\"), shifting the ratio from 1:1.29 to 1.55:1."
  },
  "print-bleed-crop-marks-aspect-ratio": {
    "src": "/images/guides/print-bleed-crop-marks-aspect-ratio.svg",
    "alt": "Prepress print bleed diagram showing outer bleed box, trim crop marks, and inner safe area",
    "caption": "Standard 0.125\" (3mm) bleed extends artwork past trim marks so guillotine cutting leaves zero white borders."
  },
  "billboard-large-format-aspect-ratios": {
    "src": "/images/guides/billboard-large-format-aspect-ratios.svg",
    "alt": "Billboard large format scaling diagram converting 14x48 ft bulletin to 1:10 artboard scale at 300 PPI",
    "caption": "A 14×48 ft highway bulletin (3.43:1) is built at 1:10 scale (16.8\" × 57.6\" @ 300 PPI) yielding 30 effective DPI."
  },
  "canvas-printing-gallery-wrap-aspect-ratios": {
    "src": "/images/guides/canvas-printing-gallery-wrap-aspect-ratios.svg",
    "alt": "Gallery wrap canvas diagram showing front 16x20 face plus 1.5-inch wrapped side edges",
    "caption": "A 16×20\" canvas on 1.5\" bars requires a 19×23\" total image (adding 3\" to both width and height)."
  },
  "image-cropping-guide": {
    "src": "/images/guides/image-cropping-guide.svg",
    "alt": "Focal point cropping diagram showing 16:9 source image cropped to 1:1 and 9:16 around a subject anchor",
    "caption": "Focal-point cropping anchors the crop box to subject coordinates (x, y) rather than blindly centering."
  },
  "resizing-images-without-stretching": {
    "src": "/images/guides/resizing-images-without-stretching.svg",
    "alt": "Comparison of stretched non-proportional resize versus aspect-locked proportional scaling",
    "caption": "Locking aspect ratio or using CSS object-fit: cover prevents unnatural horizontal or vertical stretching."
  },
  "nextjs-image-aspect-ratio-optimization": {
    "src": "/images/guides/nextjs-image-aspect-ratio-optimization.svg",
    "alt": "Next.js Image optimization diagram comparing intrinsic width/height mode versus responsive fill with aspect-ratio",
    "caption": "Use explicit width/height for fixed slots, or parent aspect-ratio + fill + sizes for fluid responsive cards."
  },
  "webp-avif-modern-image-formats-aspect-ratio": {
    "src": "/images/guides/webp-avif-modern-image-formats-aspect-ratio.svg",
    "alt": "File size and visual efficiency comparison across JPEG, WebP, and AVIF at 1920x1080",
    "caption": "AVIF and WebP preserve exact pixel dimensions and aspect ratio while cutting payload size by 30% to 50%."
  },
  "batch-image-resizing-ecommerce-aspect-ratio": {
    "src": "/images/guides/batch-image-resizing-ecommerce-aspect-ratio.svg",
    "alt": "E-commerce batch image pipeline converting varied supplier product photos into uniform 2048x2048 1:1 tiles",
    "caption": "Padding & centering mixed-ratio product photos onto a uniform 2048×2048 (1:1) canvas prevents cropping."
  },
  "understanding-ultrawide-monitors": {
    "src": "/images/guides/understanding-ultrawide-monitors.svg",
    "alt": "Comparison of 16:9, 21:9 ultrawide, and 32:9 super-ultrawide monitor field of view",
    "caption": "21:9 expands peripheral immersion without split bezels, while 32:9 replaces two 16:9 monitors seamlessly."
  },
  "tv-aspect-ratios-crt-to-oled": {
    "src": "/images/guides/tv-aspect-ratios-crt-to-oled.svg",
    "alt": "Television aspect ratio evolution from 4:3 CRT sets to 16:9 4K OLED screens and 21:9 cinema mode",
    "caption": "Television standardized on 16:9 as the geometric midpoint between 4:3 broadcast TV and 2.39:1 cinema."
  },
  "display-scaling-non-native-aspect-ratio-artifacts": {
    "src": "/images/guides/display-scaling-non-native-aspect-ratio-artifacts.svg",
    "alt": "Display scaling diagram comparing non-native stretched output versus integer and aspect-preserved scaling",
    "caption": "Integer scaling (e.g., 1080p → 4K = 2×2 pixel blocks) keeps pixels razor-sharp with zero interpolation blur."
  },
  "foldable-phone-screen-aspect-ratios": {
    "src": "/images/guides/foldable-phone-screen-aspect-ratios.svg",
    "alt": "Foldable phone aspect ratio comparison showing 21:9 outer cover screen and 6:5 unfolded inner tablet canvas",
    "caption": "Foldables transition instantly from tall 21:9–23:9 cover screens to near-square ~6:5 inner multitasking canvases."
  },
  "dual-monitor-aspect-ratio-alignment": {
    "src": "/images/guides/dual-monitor-aspect-ratio-alignment.svg",
    "alt": "Dual monitor setup diagram comparing 27-inch landscape 16:9 paired with 24-inch vertical 9:16 or 34-inch 21:9",
    "caption": "Pairing monitors with matching vertical height and PPI (~109 PPI) keeps cursor movement and window scaling seamless."
  },
  "social-media-image-dimensions-cheat-sheet": {
    "src": "/images/guides/social-media-image-dimensions-cheat-sheet.svg",
    "alt": "Master social media aspect ratio cheat sheet covering 16:9, 4:5, 1:1, 2:3, and 9:16",
    "caption": "Three core ratios (4:5 Portrait, 16:9 Landscape, 9:16 Vertical) cover 90% of modern social media placements."
  },
  "pinterest-pin-dimensions-aspect-ratio": {
    "src": "/images/guides/pinterest-pin-dimensions-aspect-ratio.svg",
    "alt": "Pinterest pin aspect ratio diagram comparing optimal 2:3 (1000x1500) pin against over-tall truncated pins",
    "caption": "Standard 2:3 Pins (1000×1500 px) display in full without Pinterest feed truncation above 1:2.1."
  },
  "twitter-x-image-sizes-aspect-ratio": {
    "src": "/images/guides/twitter-x-image-sizes-aspect-ratio.svg",
    "alt": "X (Twitter) image size guide showing 3:1 profile header, 16:9 single post, and multi-image grid ratios",
    "caption": "X displays single 16:9 and 3:4 images uncropped in timeline, while 4-image grids crop each tile to 16:9."
  },
  "4k-vs-uhd-difference": {
    "src": "/images/guides/4k-vs-uhd-difference.svg",
    "alt": "Diagram comparing DCI 4K (4096x2160, 1.90:1) cinema standard versus 4K UHD (3840x2160, 16:9) consumer TV",
    "caption": "DCI 4K (4096×2160, 1.90:1) is 256 pixels wider than consumer 4K UHD (3840×2160, 16:9)."
  },
  "what-is-2k-resolution": {
    "src": "/images/guides/what-is-2k-resolution.svg",
    "alt": "Resolution comparison separating true DCI 2K (2048x1080) from 1440p QHD (2560x1440)",
    "caption": "True DCI 2K is 2048×1080 (close to 1080p), whereas 2560×1440 is officially Quad HD (QHD / 2.5K)."
  },
  "resize-image-without-losing-quality": {
    "src": "/images/guides/resize-image-without-losing-quality.svg",
    "alt": "Image resampling comparison showing clean Lanczos downscaling versus blurry bicubic upscaling",
    "caption": "Downscaling preserves sharpness with Lanczos resampling, while upscaling relies on interpolation."
  },
  "megapixels-to-print-size-chart": {
    "src": "/images/guides/megapixels-to-print-size-chart.svg",
    "alt": "Chart mapping camera megapixels (12 MP, 24 MP, 45 MP) to maximum native 300 DPI print dimensions",
    "caption": "A 24 MP (6000×4000) photo prints natively up to 20×13.3 inches at 300 DPI without upscaling."
  },
  "viewing-distance-print-resolution": {
    "src": "/images/guides/viewing-distance-print-resolution.svg",
    "alt": "Formula diagram showing required print DPI decreasing inversely with viewing distance",
    "caption": "Human visual acuity (~1 arcminute) means required DPI drops inversely as viewing distance increases."
  }
};
