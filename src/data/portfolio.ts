export type PortfolioCategory =
  | "Portraits & Models"
  | "Concerts & Stage"
  | "Nightlife & Events"
  | "Couples & Pre-Wedding"
  | "Celebrities & BTS";

export interface PortfolioItem {
  id: string;
  title: string;
  subject: string;
  category: PortfolioCategory;
  location: string;
  date: string;
  image: string;
  width: number;
  height: number;
  aspectClass: string;
  postUrl: string;
  tags: string;
  story: string;
  packageSuggestion: string;
}

export interface PackageTier {
  id: string;
  name: string;
  subtitle: string;
  investment: string;
  duration: string;
  featured?: boolean;
  deliverables: string[];
  idealFor: string;
}

export interface CollaborationHighlight {
  id: string;
  name: string;
  handle: string;
  role: string;
  location: string;
  note: string;
}

export const STUDIO_NAME = "Pavan Yeddala Photography";
export const INSTAGRAM_URL =
  "https://www.instagram.com/pavanykphotographyofficial?hvrq=MWJiNGJ3MHJtNHo1aA==";
export const THREADS_URL =
  "https://www.threads.com/@pavanykphotographyofficial";
export const INSTAGRAM_HANDLE = "@pavanykphotographyofficial";

/**
 * Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local (digits with country code, e.g. "919876543210")
 * or replace the fallback below so inquiries open directly in Pavan's WhatsApp chat.
 */
export const WHATSAPP_DISPLAY = "+91 70133 39399";
export const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "917013339399"
).replace(/\D/g, "");

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

export const PORTFOLIO_CATEGORIES: Array<"All" | PortfolioCategory> = [
  "All",
  "Portraits & Models",
  "Concerts & Stage",
  "Nightlife & Events",
  "Couples & Pre-Wedding",
  "Celebrities & BTS",
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "mangli-concert",
    title: "Live Stage Energy — Mangli",
    subject: "Mangli (@soundsofmangli)",
    category: "Concerts & Stage",
    location: "Sullurpeta, Andhra Pradesh",
    date: "Jan 2025",
    image: "/images/ig/mangli-concert.webp",
    width: 1440,
    height: 1352,
    aspectClass: "aspect-[1440/1352]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/DFQLVCuyPoc/",
    tags: "Concert · Stage Lighting · @soundsofmangli",
    story:
      "Captured live on stage during a high-energy evening performance—balancing vibrant concert beams, motion, and crisp subject focus while styled by @rishi_chowdary.",
    packageSuggestion: "Concert, Pub & Event Coverage",
  },
  {
    id: "mangli-portrait",
    title: "Magenta Silk & Traditional Grace",
    subject: "Mangli (@soundsofmangli)",
    category: "Portraits & Models",
    location: "Sullurpeta, Andhra Pradesh",
    date: "Jan 2025",
    image: "/images/ig/mangli-portrait.webp",
    width: 1440,
    height: 1800,
    aspectClass: "aspect-[4/5]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/DFRrLyXSrq3/",
    tags: "Celebrity Portrait · @neerusindia · @tyohaarsilverjewellery",
    story:
      "Warm backstage editorial portrait celebrating intricate floral embroidery, silver jewellery, and natural expression before the live concert set.",
    packageSuggestion: "Model Portfolio & Editorial Portrait",
  },
  {
    id: "jp-nagar-boardwalk",
    title: "Boardwalk Fashion Lookbook",
    subject: "@matt_nature_trice",
    category: "Portraits & Models",
    location: "JP Nagar 4th Phase, Bengaluru",
    date: "Jan 2025",
    image: "/images/ig/jp-nagar-boardwalk.webp",
    width: 1440,
    height: 1800,
    aspectClass: "aspect-[4/5]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/DEllzWVyhEG/",
    tags: "Model Portfolio · Natural Light · Telephoto Bokeh",
    story:
      "Full-length urban outdoor fashion frame shot along a shaded park boardwalk in JP Nagar, using shallow depth of field to isolate movement and dark silhouettes.",
    packageSuggestion: "Model Portfolio & Editorial Portrait",
  },
  {
    id: "nightlife-red",
    title: "After Hours in Crimson",
    subject: "@matt_nature_trice",
    category: "Nightlife & Events",
    location: "Orion Mall, Bengaluru",
    date: "Jan 2025",
    image: "/images/ig/nightlife-red.webp",
    width: 1440,
    height: 1800,
    aspectClass: "aspect-[4/5]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/DEjPKVDSNR6/",
    tags: "Pub & Nightlife · Low-Light Candid · Bengaluru",
    story:
      "Ambient low-light event portraiture in bustling nightlife crowds—preserving rich warm skin tones and dramatic red highlights without harsh on-camera flash.",
    packageSuggestion: "Concert, Pub & Event Coverage",
  },
  {
    id: "couple-dance",
    title: "Overcast Horizon Dance",
    subject: "@prajjval_merlapaka & @devil_anu_official_",
    category: "Couples & Pre-Wedding",
    location: "Coastal Backdrop, South India",
    date: "Sep 2024",
    image: "/images/ig/couple-dance.webp",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/C_a4_z4M0-x/",
    tags: "Pre-Wedding · Couple Shoot · Dynamic Pose",
    story:
      "Movement-driven couple session framed against cool misty horizons—capturing expressive choreography and bold contrast in open daylight.",
    packageSuggestion: "Weddings & Pre-Wedding Stories",
  },
  {
    id: "nature-teal",
    title: "Emerald Botanical Portrait",
    subject: "@matt_nature_trice",
    category: "Portraits & Models",
    location: "JP Nagar 4th Phase, Bengaluru",
    date: "Jan 2025",
    image: "/images/ig/nature-teal.webp",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/DEe7HJIydwG/",
    tags: "Nature Portrait · Environmental Framing · 3:2",
    story:
      "Layered botanical foreground framing in lush Bengaluru greenery—pairing crisp teal tones with warm natural foliage accents.",
    packageSuggestion: "Model Portfolio & Editorial Portrait",
  },
  {
    id: "jp-nagar-candid",
    title: "Park Promenade Candid",
    subject: "@matt_nature_trice",
    category: "Portraits & Models",
    location: "JP Nagar 4th Phase, Bengaluru",
    date: "Jan 2025",
    image: "/images/ig/jp-nagar-candid.webp",
    width: 1440,
    height: 1440,
    aspectClass: "aspect-square",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/DEkJQXky_Wb/",
    tags: "Candid Portrait · Lifestyle · Soft Bokeh",
    story:
      "Relaxed, unscripted expression caught mid-conversation—focused on natural confidence and creamy telephoto background separation.",
    packageSuggestion: "Model Portfolio & Editorial Portrait",
  },
  {
    id: "ashika-celebrity",
    title: "Backstage With Ashika Ranganath",
    subject: "Ashika Ranganath (@ashika_rangnath) & Pavan",
    category: "Celebrities & BTS",
    location: "Sullurpeta, Andhra Pradesh",
    date: "Jan 2026",
    image: "/images/ig/ashika-celebrity.webp",
    width: 1350,
    height: 1800,
    aspectClass: "aspect-[3/4]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/DTeq3KBDzzs/",
    tags: "Celebrity Event · Backstage · @ashika_rangnath",
    story:
      "Behind-the-scenes appearance during promotional events in Sullurpeta—part of Pavan's ongoing celebrity, film, and live entertainment coverage.",
    packageSuggestion: "Concert, Pub & Event Coverage",
  },
];

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: "model-portfolio",
    name: "Model Portfolio & Editorial Portrait",
    subtitle: "Models · Artists · Personal Branding",
    investment: "Starting at ₹18,000",
    duration: "3–4 Hours · Outdoor or Studio Locations",
    idealFor:
      "Models, actors, creators, and professionals building a high-impact lookbook or Instagram presence.",
    deliverables: [
      "Concept direction, wardrobe guidance & location scouting in Bengaluru / AP",
      "Multiple outfit & lighting setups (natural bokeh + sculpted low-key)",
      "40+ fully retouched high-resolution editorial frames",
      "Vertical 4:5 & 9:16 crops optimized for Instagram & casting portfolios",
      "48-hour express preview delivery",
    ],
  },
  {
    id: "weddings-prewedding",
    name: "Weddings & Pre-Wedding Stories",
    subtitle: "Pre-Wedding · Engagements · Weddings",
    investment: "Starting at ₹65,000",
    duration: "Full-Day & Multi-Event Options Available",
    featured: true,
    idealFor:
      "Couples seeking candid storytelling, dynamic pre-wedding shoots, and vibrant wedding documentation.",
    deliverables: [
      "Lead photographer Pavan Yeddala + candid & lighting support crew",
      "Pre-wedding concept shoot planning & golden-hour timeline curation",
      "450+ hand-graded high-resolution digital photographs",
      "Next-day vertical teaser frames & Instagram-ready highlight set",
      "Optional fine-art printed wedding album & multi-day destination add-on",
    ],
  },
  {
    id: "concerts-events",
    name: "Concert, Pub & Event Coverage",
    subtitle: "Live Concerts · Nightlife · Brand Launches · Reels",
    investment: "Starting at ₹35,000",
    duration: "Full Event Coverage · Photo + Optional Reel Filmmaking",
    idealFor:
      "Live music concerts, pub/club nights, celebrity appearances, music videos, and cultural festivals.",
    deliverables: [
      "Fast low-light prime & telephoto stage coverage without intrusive flash",
      "Artist, crowd, VIP & backstage candid documentation",
      "Same-night / 12-hour press & social-media highlight batch",
      "150+ color-graded event photographs ready for press & sponsors",
      "Optional filmmaker vertical reel / music promo edit (@pavanykphotographyofficial)",
    ],
  },
];

export const COLLABORATIONS: CollaborationHighlight[] = [
  {
    id: "c-mangli",
    name: "Mangli Live Concert & Styling",
    handle: "@soundsofmangli",
    role: "Stage & Portrait Photography",
    location: "Sullurpeta, AP",
    note: "Full live concert stage coverage and traditional backstage portraiture alongside stylist @rishi_chowdary and @neerusindia.",
  },
  {
    id: "c-ashika",
    name: "Celebrity & Promotional Appearances",
    handle: "@ashika_rangnath",
    role: "Event & Media Documentation",
    location: "Andhra Pradesh & Bengaluru",
    note: "On-ground coverage for regional cinema promotions, public appearances, and talent spotlights.",
  },
  {
    id: "c-wazir",
    name: "Music Video & Rap Visuals",
    handle: "@wazir.music",
    role: "Filmmaking & Reels Direction",
    location: "Bengaluru",
    note: "Collaborative music reels, moody performance visuals, and nightlife cinema edits tailored for artists and venues.",
  },
];
