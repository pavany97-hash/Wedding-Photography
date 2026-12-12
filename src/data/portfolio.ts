export type PortfolioCategory =
  | "Portraits & Models"
  | "Couples & Pre-Wedding"
  | "Concerts & Stage"
  | "Celebrities & Cinema"
  | "Nightlife & Events"
  | "Landscapes & Travel";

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
  featuredInAll?: boolean;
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
 * or update the fallback below so inquiries open directly in Pavan's WhatsApp chat.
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
  "Couples & Pre-Wedding",
  "Concerts & Stage",
  "Celebrities & Cinema",
  "Nightlife & Events",
  "Landscapes & Travel",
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
      "Captured live on stage during a high-energy evening performance—balancing vibrant concert beams, motion, and crisp focus while styled by @rishi_chowdary.",
    packageSuggestion: "Concert, Pub & Event Coverage",
    featuredInAll: true,
  },
  {
    id: "prathibha-miss-south",
    title: "Miss South India Editorial",
    subject: "Prathibha Govindaraj (@prathibha_govindaraj)",
    category: "Celebrities & Cinema",
    location: "Bengaluru, India",
    date: "Jul 2022",
    image: "/images/ig/prathibha-miss-south.jpg",
    width: 960,
    height: 1440,
    aspectClass: "aspect-[2/3]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/CgHZJdkp3WT/",
    tags: "Pageant · Traditional Silk · @missindiaorg",
    story:
      "Outdoor crimson silk saree editorial featuring Miss South India Champion 2022 Prathibha Govindaraj—natural dappled sunlight paired with lush emerald bokeh.",
    packageSuggestion: "Model Portfolio & Editorial Portrait",
    featuredInAll: true,
  },
  {
    id: "pulicat-couple",
    title: "Blue Hour at Pulicat Lake",
    subject: "@rupeshbaburprs & Partner",
    category: "Couples & Pre-Wedding",
    location: "Pulicat Lake, Sullurpeta",
    date: "Oct 2020",
    image: "/images/ig/pulicat-couple.jpg",
    width: 1440,
    height: 892,
    aspectClass: "aspect-[16/10]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/CG4Wcdag72z/",
    tags: "Pre-Wedding · Lakeside Twilight · Wide Frame",
    story:
      "Unhurried lakeside couple portrait against twilight cobalt waters—celebrating genuine warmth and calm open-air framing.",
    packageSuggestion: "Weddings & Pre-Wedding Stories",
    featuredInAll: true,
  },
  {
    id: "whitefield-red",
    title: "Crimson Editorial — Whitefield",
    subject: "Fashion Model Series",
    category: "Portraits & Models",
    location: "ITPL, Whitefield, Bengaluru",
    date: "May 2024",
    image: "/images/ig/whitefield-red.webp",
    width: 1440,
    height: 1800,
    aspectClass: "aspect-[4/5]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/C7jc0mhyViY/",
    tags: "Model Portfolio · Telephoto · Bengaluru",
    story:
      "High-contrast street fashion portrait shot in Whitefield—clean subject isolation and rich crimson tones tailored for casting lookbooks.",
    packageSuggestion: "Model Portfolio & Editorial Portrait",
    featuredInAll: true,
  },
  {
    id: "kuchipudi-stage",
    title: "Rhythm of Kuchipudi",
    subject: "@tulu___girlyyy (@manas__kuchipudi)",
    category: "Concerts & Stage",
    location: "Classical Stage Showcase",
    date: "Dec 2020",
    image: "/images/ig/kuchipudi-stage.jpg",
    width: 1440,
    height: 1440,
    aspectClass: "aspect-square",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/CJA-lzNg3GT/",
    tags: "Classical Dance · Cultural Stage · Mudra",
    story:
      "Freezing classical hand mudras and emerald-gold silk movement mid-performance under colorful theatrical stage spotlights.",
    packageSuggestion: "Concert, Pub & Event Coverage",
    featuredInAll: true,
  },
  {
    id: "mannara-chopra",
    title: "Mannara Chopra — Spotlight",
    subject: "Mannara Chopra (@memannara)",
    category: "Celebrities & Cinema",
    location: "Sullurpeta, Andhra Pradesh",
    date: "Jun 2023",
    image: "/images/ig/mannara-chopra.webp",
    width: 1440,
    height: 1440,
    aspectClass: "aspect-square",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/CteNSrfyVl5/",
    tags: "Celebrity Event · Candid Portrait · @memannara",
    story:
      "Warm candid backstage portrait of actress Mannara Chopra during promotional appearances in Andhra Pradesh.",
    packageSuggestion: "Concert, Pub & Event Coverage",
    featuredInAll: true,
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
      "Ambient low-light event portraiture in bustling nightlife crowds—preserving rich warm skin tones and dramatic red highlights without harsh flash.",
    packageSuggestion: "Concert, Pub & Event Coverage",
    featuredInAll: true,
  },
  {
    id: "sriharikota-night",
    title: "Sriharikota Launch Monument",
    subject: "ISRO Satish Dhawan Space Centre",
    category: "Landscapes & Travel",
    location: "Sriharikota, Andhra Pradesh",
    date: "Jul 2021",
    image: "/images/ig/sriharikota-night.jpg",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/CR2nsbtgpaF/",
    tags: "Night Architecture · Travel · Long Exposure",
    story:
      "Illuminated PSLV monument at night framed by warm architectural floodlights and deep coastal sky shadows.",
    packageSuggestion: "Model Portfolio & Editorial Portrait",
    featuredInAll: true,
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
    featuredInAll: true,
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
      "Warm backstage editorial portrait celebrating intricate floral embroidery, silver jewellery, and natural joy before the live concert set.",
    packageSuggestion: "Model Portfolio & Editorial Portrait",
  },
  {
    id: "honey-rose",
    title: "Emerald Saree & Ruby Choker",
    subject: "Honey Rose (@honeyroseinsta)",
    category: "Celebrities & Cinema",
    location: "Film & Event Appearance",
    date: "Nov 2023",
    image: "/images/ig/honey-rose.webp",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/C0OtE5myPhg/",
    tags: "Celebrity Appearance · Event Flash · @honeyroseinsta",
    story:
      "Press-line event portrait capturing actress Honey Rose amid enthusiastic crowds in vibrant emerald silk.",
    packageSuggestion: "Concert, Pub & Event Coverage",
  },
  {
    id: "lagori-concert",
    title: "Lagori Live — Bengaluru Crowd",
    subject: "Lagori (@lagorimusic)",
    category: "Concerts & Stage",
    location: "Bengaluru, India",
    date: "Jan 2021",
    image: "/images/ig/lagori-concert.jpg",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/CJ6a9pPgNxZ/",
    tags: "Live Band · Bengaluru Music · Stage Perspective",
    story:
      "Creative layered framing from the concert pit during a live Bengaluru show by folk-rock band Lagori.",
    packageSuggestion: "Concert, Pub & Event Coverage",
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
      "Full-length urban outdoor fashion frame shot along a shaded park boardwalk in JP Nagar, using shallow depth of field to isolate movement.",
    packageSuggestion: "Model Portfolio & Editorial Portrait",
  },
  {
    id: "bombay-brasserie",
    title: "Warm Amber Lounge Portrait",
    subject: "Bhavana (@bhavanacy_08)",
    category: "Nightlife & Events",
    location: "Bombay Brasserie, Bengaluru",
    date: "Jun 2022",
    image: "/images/ig/bombay-brasserie.webp",
    width: 1440,
    height: 1440,
    aspectClass: "aspect-square",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/CevbyJoOAez/",
    tags: "Pub & Dining · Warm Tungsten · Candid",
    story:
      "Intimate low-light lifestyle portrait framed inside Bombay Brasserie's warm ambient tungsten glow.",
    packageSuggestion: "Concert, Pub & Event Coverage",
  },
  {
    id: "cottages-couple",
    title: "Timber Cottages Afternoon",
    subject: "@rupeshbaburprs & Partner",
    category: "Couples & Pre-Wedding",
    location: "Sullurpeta, Andhra Pradesh",
    date: "Feb 2021",
    image: "/images/ig/cottages-couple.jpg",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/CLRUAC2A6D1/",
    tags: "Couple Session · Resort Grounds · Natural Light",
    story:
      "Relaxed Valentine's couple shoot styled with matching monochrome stripes against warm timber cottages and tall meadow grass.",
    packageSuggestion: "Weddings & Pre-Wedding Stories",
  },
  {
    id: "hogenakkal-bw",
    title: "Monochrome Rapids — Hogenakkal",
    subject: "Hogenakkal Falls Expedition",
    category: "Landscapes & Travel",
    location: "Hogenakkal Falls, Tamil Nadu",
    date: "Jul 2021",
    image: "/images/ig/hogenakkal-bw.jpg",
    width: 1440,
    height: 806,
    aspectClass: "aspect-[16/9]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/CRgnBb9A08S/",
    tags: "Black & White · Adventure · Fine Art",
    story:
      "High-contrast monochrome overhead composition capturing weightless calm amid flowing river currents.",
    packageSuggestion: "Model Portfolio & Editorial Portrait",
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
    id: "warangal-cinema",
    title: "Afterlife — Cinema Still",
    subject: "Horror Concept Film Shoot",
    category: "Celebrities & Cinema",
    location: "Warangal, Telangana",
    date: "Apr 2024",
    image: "/images/ig/warangal-cinema.webp",
    width: 1440,
    height: 1440,
    aspectClass: "aspect-square",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/C5sXOzgS7vo/",
    tags: "Cinema Still · Horror Concept · Filmmaker",
    story:
      "Atmospheric genre film still shot on location in Warangal—demonstrating stark silhouette composition and dramatic narrative grading.",
    packageSuggestion: "Concert, Pub & Event Coverage",
  },
  {
    id: "pulicat-shoreline",
    title: "Solitude on the Sandbar",
    subject: "Pulicat Minimalist Series",
    category: "Landscapes & Travel",
    location: "Pulicat, Sullurpeta",
    date: "Sep 2020",
    image: "/images/ig/pulicat-shoreline.jpg",
    width: 1440,
    height: 810,
    aspectClass: "aspect-[16/9]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/CFZ64i5gET5/",
    tags: "Minimalist Landscape · Shoreline · 16:9",
    story:
      "Low-angle coastal composition placing a lone silhouette between tranquil cerulean sky and shimmering shallow tide.",
    packageSuggestion: "Model Portfolio & Editorial Portrait",
  },
  {
    id: "sivamani-bts",
    title: "Backstage With Maestro Sivamani",
    subject: "Sivamani (@asivamanidrums_official) & Pavan",
    category: "Celebrities & Cinema",
    location: "Namma Bengaluru",
    date: "Aug 2024",
    image: "/images/ig/sivamani-bts.webp",
    width: 1440,
    height: 1440,
    aspectClass: "aspect-square",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/C_DCpEBSwBx/",
    tags: "Music Legend · Backstage · Bengaluru",
    story:
      "Backstage moment alongside world-renowned percussionist Sivamani during live music programming in Bengaluru.",
    packageSuggestion: "Concert, Pub & Event Coverage",
  },
  {
    id: "city-skyline-night",
    title: "Twilight Over Sullurpeta",
    subject: "Urban Nightscape Study",
    category: "Nightlife & Events",
    location: "Sullurpeta, Andhra Pradesh",
    date: "Nov 2020",
    image: "/images/ig/city-skyline-night.jpg",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/CHF3et3Adyj/",
    tags: "Night Cityscape · Architecture · Warm Lights",
    story:
      "Elevated night panorama tracing glowing sodium streetlamps and distant dark ridges after dusk.",
    packageSuggestion: "Concert, Pub & Event Coverage",
  },
  {
    id: "tirupati-kids",
    title: "Golden Hour Childhood Candid",
    subject: "@apumadhumolagara",
    category: "Portraits & Models",
    location: "Tirupati, Andhra Pradesh",
    date: "Jul 2024",
    image: "/images/ig/tirupati-kids.webp",
    width: 1440,
    height: 960,
    aspectClass: "aspect-[3/2]",
    postUrl: "https://www.instagram.com/pavanykphotographyofficial/p/C9ugD6FSjRh/",
    tags: "Kids & Family · Lifestyle · Soft Bokeh",
    story:
      "Playful low-angle lifestyle portrait capturing authentic personality with rich warm garden bokeh.",
    packageSuggestion: "Model Portfolio & Editorial Portrait",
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
    id: "c-celebrities",
    name: "Mannara Chopra, Honey Rose & Miss South India",
    handle: "@memannara · @honeyroseinsta · @prathibha_govindaraj",
    role: "Celebrity & Pageant Portraiture",
    location: "Bengaluru & Andhra Pradesh",
    note: "Red-carpet appearances, traditional saree editorials, and press-line portraits across film promotions and pageant milestones.",
  },
  {
    id: "c-concerts",
    name: "Mangli Live, Lagori & Maestro Sivamani",
    handle: "@soundsofmangli · @lagorimusic · @asivamanidrums_official",
    role: "Live Concerts & Stage Coverage",
    location: "Sullurpeta & Bengaluru",
    note: "High-energy stage performances, folk concerts, and backstage artist documentation under complex live lighting.",
  },
  {
    id: "c-music-film",
    name: "Wazir Music & Independent Cinema",
    handle: "@wazir.music · @matt_nature_trice",
    role: "Cinematography, Models & Reels",
    location: "Bengaluru & Telangana",
    note: "Collaborative music reels, nightlife pub visuals, model lookbooks, and concept cinema stills.",
  },
];
