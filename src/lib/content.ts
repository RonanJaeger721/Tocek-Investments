import companyData from "../../content/company.json";
import newsData from "../../content/news.json";
export type NewsArticle = {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  author?: string;
  image: string;
  imageAlt: string;
  body: string[];
  approved: boolean;
  source?: string;
};
export type Market = {
  country: string;
  type: "operating" | "distribution" | "partner" | "target";
  location: string;
  approved: boolean;
  longitude?: number;
  latitude?: number;
};
export type Partner = {
  name: string;
  description: string;
  country: string;
  type: "distribution" | "production" | "research" | "institutional";
  approved: boolean;
  logo?: string;
  logoApproved?: boolean;
};
export const news = (newsData as NewsArticle[])
  .filter((a) => a.approved && a.slug && a.publishedAt && a.body.length > 0)
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
export const company = companyData;
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://tocek-investments.vercel.app";
export type Crop = {
  slug: string;
  name: string;
  group: "Cereals" | "Legumes" | "Oilseeds" | "Pastures";
  botanical: string;
  image: string;
  description: string;
  source: string;
};
export const crops: Crop[] = [
  {
    slug: "maize",
    name: "Maize",
    group: "Cereals",
    botanical: "Zea mays",
    image: "variety-zs265",
    description:
      "Four white maize hybrids, from the earlier ZD 651 to the widely adapted ZS265.",
    source: "Company profile 2024; Zimbabwe Seed Association",
  },
  {
    slug: "soyabeans",
    name: "Soyabeans",
    group: "Legumes",
    botanical: "Glycine max",
    image: "field-soya",
    description:
      "Bimha is a broad-leafed soyabean with a determinate growth habit, published at 120 to 125 days to maturity.",
    source: "Company profile 2024",
  },
  {
    slug: "sugar-beans",
    name: "Sugar beans",
    group: "Legumes",
    botanical: "Phaseolus vulgaris",
    image: "field-gloria",
    description:
      "Two early maturing sugar beans: the biofortified NUA45 and the bushy, rust-tolerant Gloria.",
    source: "Company profile 2024",
  },
  {
    slug: "sorghum",
    name: "Sorghum",
    group: "Cereals",
    botanical: "Sorghum bicolor",
    image: "field-sorghum",
    description:
      "Macia is a white, early maturing sorghum with excellent milling qualities, ideal for drought-prone areas.",
    source: "Company profile 2024",
  },
  {
    slug: "sunflower",
    name: "Sunflower",
    group: "Oilseeds",
    botanical: "Helianthus annuus",
    image: "variety-peredovik",
    description:
      "Peredovik, a black-seeded sunflower with nodding heads and a published 110 days to maturity.",
    source: "Zimbabwe Seed Association member directory",
  },
  {
    slug: "pearl-millet",
    name: "Pearl millet",
    group: "Cereals",
    botanical: "Cenchrus americanus",
    image: "variety-okashana",
    description:
      "Okashana is a short, early maturing pearl millet with light grey grain and good drought tolerance.",
    source: "Company profile 2024",
  },
  {
    slug: "groundnuts",
    name: "Groundnuts",
    group: "Legumes",
    botanical: "Arachis hypogaea",
    image: "variety-njiva",
    description:
      "Njiva is a short-duration groundnut with two-seeded pods and drought stress tolerance.",
    source: "Company profile 2024",
  },
  {
    slug: "cowpeas",
    name: "Cowpeas",
    group: "Legumes",
    botanical: "Vigna unguiculata",
    image: "variety-cbc2",
    description:
      "Two early cowpeas: the very drought tolerant CBC2 and the upright, semi-bushy IT 18.",
    source: "Company profile 2024",
  },
  {
    slug: "wheat",
    name: "Wheat",
    group: "Cereals",
    botanical: "Triticum aestivum",
    image: "field-wheat",
    description:
      "Dande is a medium maturing wheat for irrigated winter production, with good milling and baking qualities.",
    source: "Company profile 2024",
  },
  {
    slug: "finger-millet",
    name: "Finger millet",
    group: "Cereals",
    botanical: "Eleusine coracana",
    image: "finger-millet",
    description:
      "A small grain crop in our portfolio. Speak to the team about the current seed offering.",
    source: "Company profile 2024",
  },
  { slug: "rhodes-grass", name: "Rhodes grass", group: "Pastures", botanical: "Chloris gayana", image: "field-rhodes", description: "Katambora Rhodes Grass. Explore pasture seed and discuss your forage requirements with our team.", source: "Ayanda, WhatsApp, 29 December 2026" }

];
export type Variety = {
  slug: string;
  name: string;
  crop: string;
  description: string;
  source: string;
  seedType?: string;
  maturity?: string;
  regions?: string;
  yieldPotential?: string;
  packaging?: string;
  technicalPdf?: string;
  /** Published seed rate, transcribed from the client brochure. */
  seedRate?: string;
  /** Published characteristics, transcribed from the client brochure. */
  traits?: string[];
  /** Published days to physiological maturity, used by the season planner. */
  days?: { min: number; max: number; where?: string }[];
  /** A photograph of this variety, from the client or their brochure. */
  photo?: string;
  /** A second photograph of the crop in the field. */
  field?: string;
};
export const varieties: Variety[] = [
  {
    "slug": "zd651",
    "name": "ZD 651",
    "crop": "maize",
    "description": "White early to medium maturity hybrid with excellent grain quality.",
    "source": "/resources/product-guide",
    "maturity": "120–125 days",
    "yieldPotential": "Up to 8 t/ha",
    "traits": [
      "Excellent grain quality",
      "Very good performer in drought situations"
    ],
    "days": [
      {
        "min": 120,
        "max": 125
      }
    ],
    "photo": "variety-zd651"
  },
  {
    "slug": "zd621",
    "name": "ZD 621",
    "crop": "maize",
    "description": "White medium maturing hybrid with good drought tolerance and standability.",
    "source": "/resources/product-guide",
    "maturity": "125–130 days",
    "yieldPotential": "Up to 9.5 t/ha",
    "traits": [
      "Good drought tolerance",
      "Good standability at up to 65,000 plants per hectare"
    ],
    "days": [
      {
        "min": 125,
        "max": 130
      }
    ],
    "photo": "variety-zd621"
  },
  {
    "slug": "zd509",
    "name": "ZD 509",
    "crop": "maize",
    "description": "White early to medium maturing hybrid, suitable for grain and green maize production.",
    "source": "/resources/product-guide",
    "maturity": "130–135 days",
    "yieldPotential": "8–11 t/ha",
    "traits": [
      "Good tolerance to major maize diseases",
      "Good husk cover",
      "Excellent standability and very good lodging resistance",
      "Very good tolerance to storage pests",
      "Good adaptability and drought tolerance",
      "Suitable for grain and green maize"
    ],
    "days": [
      {
        "min": 130,
        "max": 135
      }
    ],
    "photo": "variety-zd509"
  },
  {
    "slug": "zs265",
    "name": "ZS265",
    "crop": "maize",
    "description": "White early to medium maturing hybrid with wide regional adaptation.",
    "source": "/resources/product-guide",
    "maturity": "130–135 days",
    "yieldPotential": "7–12 t/ha",
    "traits": [
      "Top performer in drought-prone areas and low nitrogen soils",
      "Wide regional adaptation",
      "Excellent tolerance to MSV and GLS",
      "Excellent standability at up to 60,000 plants per hectare"
    ],
    "photo": "variety-zs265",
    "days": [
      {
        "min": 130,
        "max": 135
      }
    ],
    "field": "field-zs265"
  },
  {
    "slug": "bimha",
    "name": "Bimha",
    "crop": "soyabeans",
    "description": "Broad-leafed soyabean variety with a determinate growth habit and yellow seeds.",
    "source": "/resources/product-guide",
    "maturity": "120–125 days",
    "yieldPotential": "Up to 4 t/ha",
    "regions": "All soyabean growing areas",
    "seedRate": "100 kg/ha",
    "traits": [
      "Determinate growth habit",
      "Yellow seeds with a yellow hilum",
      "Large seeds, 280 g per 1,000 seeds"
    ],
    "days": [
      {
        "min": 120,
        "max": 125
      }
    ],
    "photo": "variety-bimha",
    "field": "field-soya-pods"
  },
  {
    "slug": "nua45",
    "name": "NUA45",
    "crop": "sugar-beans",
    "description": "Very early maturing, large kidney-sized biofortified sugar bean variety.",
    "source": "/resources/product-guide",
    "maturity": "90–95 days",
    "yieldPotential": "Up to 2.9 t/ha",
    "seedRate": "100 kg/ha",
    "traits": [
      "Large kidney-sized, biofortified seed",
      "Contains micronutrients including iron and zinc",
      "Widely adapted to different agro-ecological environments",
      "Good canning properties",
      "Fits crop rotation systems or use as a relay crop"
    ],
    "days": [
      {
        "min": 90,
        "max": 95
      }
    ],
    "photo": "variety-nua45"
  },
  {
    "slug": "gloria",
    "photo": "variety-gloria",
    "name": "Gloria",
    "crop": "sugar-beans",
    "description": "Early maturing, semi-determinate bushy bean variety.",
    "source": "/resources/product-guide",
    "maturity": "93 days",
    "yieldPotential": "Up to 3 t/ha",
    "regions": "Low, medium and high veld",
    "traits": [
      "Semi-determinate, bushy type",
      "Seed size of 44 g per 100 seeds",
      "Good tolerance to bean rust",
      "Good tolerance to common bacterial blight",
      "Swells when cooked"
    ],
    "days": [
      {
        "min": 93,
        "max": 93
      }
    ],
    "field": "field-gloria"
  },
  {
    "slug": "dande",
    "name": "Dande",
    "crop": "wheat",
    "description": "Medium maturing cultivar suited to irrigated winter wheat production.",
    "source": "/resources/product-guide",
    "maturity": "138 days in the highveld; 108 days in the lowveld",
    "yieldPotential": "Up to 8 t/ha",
    "regions": "Irrigated winter wheat growing areas",
    "seedRate": "130 kg/ha",
    "traits": [
      "Compact tillering capacity and medium height",
      "Moderate resistance to leaf rust and powdery mildew",
      "Good standability",
      "Good milling and baking qualities"
    ],
    "photo": "field-wheat",
    "days": [
      {
        "min": 138,
        "max": 138,
        "where": "highveld"
      },
      {
        "min": 108,
        "max": 108,
        "where": "lowveld"
      }
    ],
    "field": "field-harvest"
  },
  {
    "slug": "okashana",
    "name": "Okashana",
    "crop": "pearl-millet",
    "description": "Early maturing pearl millet with light grey grain and good drought tolerance.",
    "source": "/resources/product-guide",
    "maturity": "85–90 days",
    "seedRate": "5 kg/ha",
    "traits": [
      "Short stature, 1.3 m to 1.9 m tall",
      "2 to 4 effective tillers",
      "Highly tolerant to downy mildew, smut and ergot",
      "Compact to semi-compact head",
      "Good drought tolerance"
    ],
    "days": [
      {
        "min": 85,
        "max": 90
      }
    ],
    "photo": "variety-okashana",
    "field": "field-okashana"
  },
  {
    "slug": "macia",
    "name": "Macia",
    "crop": "sorghum",
    "description": "White early maturing, dwarf to semi-dwarf sorghum for drought-prone areas.",
    "source": "/resources/product-guide",
    "maturity": "115–120 days",
    "yieldPotential": "Up to 1 t/ha",
    "regions": "Drought-prone areas",
    "seedRate": "5 kg/ha",
    "traits": [
      "1.2 m to 1.5 m tall and mostly non-tillering",
      "Moderately tolerant to aphids and common leaf diseases",
      "Excellent milling qualities"
    ],
    "photo": "variety-macia",
    "days": [
      {
        "min": 115,
        "max": 120
      }
    ],
    "field": "field-sorghum"
  },
  {
    "slug": "njiva",
    "name": "Njiva",
    "crop": "groundnuts",
    "description": "Short-duration groundnut with an open growth habit and two-seeded pods.",
    "source": "/resources/product-guide",
    "maturity": "120–130 days",
    "yieldPotential": "Kernel yield up to 1 t/ha",
    "traits": [
      "Taller stature with a more open growth habit",
      "Two-seeded pods",
      "Drought stress tolerance",
      "Resistant to aphids and grain moth"
    ],
    "days": [
      {
        "min": 120,
        "max": 130
      }
    ],
    "photo": "variety-njiva"
  },
  {
    "slug": "cbc2",
    "name": "CBC2",
    "crop": "cowpeas",
    "description": "Very early maturing cowpea variety.",
    "source": "/resources/product-guide",
    "maturity": "75–85 days",
    "yieldPotential": "1–1.5 t/ha",
    "regions": "Regions III, IV and V",
    "traits": [
      "Very drought tolerant",
      "Good tolerance to scab and ascochyta",
      "Good tolerance to bacterial blight",
      "Good tolerance to most viral diseases"
    ],
    "days": [
      {
        "min": 75,
        "max": 85
      }
    ],
    "photo": "variety-cbc2"
  },
  {
    "slug": "it18",
    "name": "IT 18",
    "crop": "cowpeas",
    "description": "Upright, semi-bushy cowpea variety.",
    "source": "/resources/product-guide",
    "maturity": "88 days",
    "yieldPotential": "1–1.5 t/ha",
    "regions": "Regions II, III, IV and V",
    "traits": [
      "Upright and semi-bushy",
      "Susceptible to CABMV, scab, ascochyta, bacterial blights and major cowpea diseases"
    ],
    "days": [
      {
        "min": 88,
        "max": 88
      }
    ],
    "photo": "variety-it18"
  },
  {
    "slug": "peredovik",
    "name": "Peredovik",
    "crop": "sunflower",
    "description": "Sunflower with nodding heads at maturity and black seeds.",
    "source": "/resources/product-guide",
    "maturity": "110 days",
    "seedRate": "7 kg/ha",
    "traits": [
      "1.7 m to 1.9 m tall",
      "Resistant to root and stalk lodging",
      "Seeds hold tightly to the head",
      "Nodding heads help protect against bird damage",
      "Oil content of up to 30%",
      "Suitable as forage in its vegetative state"
    ],
    "days": [
      {
        "min": 110,
        "max": 110
      }
    ],
    "photo": "variety-peredovik",
    "field": "field-sunflower"
  },
  {
    "slug": "katambora",
    "name": "Katambora",
    "crop": "rhodes-grass",
    "description": "Rhodes grass for pasture and forage. Ask the team for current product information.",
    "source": "/resources/product-guide",
    "photo": "field-rhodes"
  }
];
export const nav = [
  { label: "Home", href: "/" },
  {
    label: "About us",
    href: "/about",
    children: [
      ["Our story", "/about/our-story"],
      ["Our values", "/about/our-values"],
    ],
  },
  {
    label: "Our solutions",
    href: "/solutions",
    children: [
      ["Seed production & processing", "/solutions/seed-production"],
      ["Agricultural products", "/solutions/agricultural-products"],
      ["Distribution enquiries", "/distribution"],
    ],
  },
  { label: "Seed portfolio", href: "/seeds" },
  {
    label: "Research",
    href: "/research",
    children: [
      ["Research & innovation", "/research"],
      ["Quality approach", "/research/quality"],
    ],
  },
  {
    label: "Global presence",
    href: "/global-presence",
    children: [
      ["Our presence", "/global-presence"],
      ["Partnerships", "/partnerships"],
    ],
  },
  {
    label: "Insights",
    href: "/insights",
    children: [
      ["News & updates", "/insights"],
      ["Farmer resources", "/resources"],
      ["Seed variety guide", "/resources/product-guide"],
    ],
  },
];
export const resourceItems = [
  {
    slug: "seed-enquiry-checklist",
    title: "Make your seed enquiry count",
    category: "Planning",
    summary:
      "A practical checklist of information to share when requesting seed availability or a quotation.",
    image: "field-grain",
    body: [
      "Start with the crop and any variety you already have in mind. If you are still choosing, tell the team that you need the current technical information.",
      "Share the country and district where you intend to grow the crop, your intended planting period and whether the enquiry concerns irrigated or rain-fed production. These details help frame your conversation; they are not a planting recommendation.",
      "Include the quantity you would like to discuss, your preferred delivery location and your required timeline. Availability, packaging and supply terms should be confirmed directly with Tocek.",
      "Ask for the current technical sheet before making a final selection. Crop management advice should come from a qualified agronomist familiar with your field conditions.",
    ],
  },
  {
    slug: "understanding-technical-sheets",
    title: "A closer look at technical information",
    category: "Seed selection",
    summary:
      "The questions to take into a variety discussion, from maturity information to local suitability.",
    image: "field-soya-pods",
    body: [
      "A variety name is the starting point of a discussion. Request the current, official technical sheet for the exact product you are considering.",
      "Ask the team which published characteristics apply to your production context. Maturity, regional suitability and disease tolerance should be checked against the official product information.",
      "A yield potential is not a guarantee. Ask how any performance information was measured and what conditions apply. Do not assume results from one location will apply to another.",
      "For crop-specific decisions, consult a qualified agronomist. This resource is an enquiry checklist and does not prescribe seed rates, chemical treatments or planting dates.",
    ],
  },
  {
    slug: "distribution-enquiry-guide",
    title: "Planning a distribution conversation",
    category: "Business",
    summary:
      "Bring a clear picture of your market, organisation and supply requirements to the table.",
    image: "field-gloria",
    body: [
      "Introduce your organisation, where it operates and the customer groups it serves. Describe your interest in distribution, commercial supply or a specific crop category.",
      "Share the countries and locations relevant to your enquiry. Cross-border supply is subject to confirmation of availability, regulatory requirements and commercial terms.",
      "Outline the quantities, delivery schedule and product information you need. Tocek will need to discuss the specific requirements before confirming a supply arrangement.",
      "Use the partnership enquiry form to prepare your request, or contact the company using the telephone details listed on the contact page.",
    ],
  },
];
export const pageInfo: Record<string, { title: string; description: string }> =
  {
    "/resources/product-guide": { title: "Seed variety guide", description: "Explore Zadzamatura varieties, published maturity information and direct regional agronomy contacts." },
    "/about": {
      title: "About Zadzamatura",
      description:
        "A Zimbabwean seed business connecting agricultural production, research and productive partnerships.",
    },
    "/about/our-story": {
      title: "Our story",
      description: "The roots and agricultural focus of Tocek Investments.",
    },
    "/about/our-values": {
      title: "Our values",
      description:
        "Quality, informed decisions and productive working relationships.",
    },
    "/solutions": {
      title: "Our solutions",
      description:
        "Seed production, processing, agricultural products and commercial supply enquiries.",
    },
    "/solutions/seed-production": {
      title: "Seed production & processing",
      description:
        "From contracted seed growers to processing, packing and distribution.",
    },
    "/solutions/agricultural-products": {
      title: "Agricultural products",
      description:
        "Enquire about Tocek’s seed portfolio and agrochemical product information.",
    },
    "/research": {
      title: "Research & innovation",
      description:
        "Field evaluation and crop development in the Tocek seed business.",
    },
    "/research/quality": {
      title: "Quality approach",
      description:
        "A closer look at production, processing and product information.",
    },
    "/global-presence": {
      title: "Global presence",
      description: "Rooted in Zimbabwe. Building relationships beyond borders.",
    },
    "/partnerships": {
      title: "Partnerships",
      description:
        "Start a conversation about distribution, seed production, research or international agricultural business.",
    },
    "/distribution": {
      title: "Distribution enquiries",
      description:
        "Discuss crop requirements, market opportunities and commercial seed supply.",
    },
    "/contact": {
      title: "Contact Zadzamatura",
      description:
        "Local and international enquiries for seed products, bulk supply and partnerships.",
    },
    "/seeds": {
      title: "Seed portfolio",
      description:
        "Explore maize, legumes, small grains and oilseeds. Search crops and varieties and request product information.",
    },
    "/resources": {
      title: "Farmer resources",
      description:
        "Useful enquiry checklists and trusted routes to agricultural information.",
    },
    "/insights": {
      title: "Insights & news",
      description:
        "Company updates and agricultural perspectives from Tocek Investments.",
    },
    "/privacy": {
      title: "Privacy policy",
      description: "How enquiry information is used by Tocek Investments.",
    },
  };
export const publicRoutes = [
  "/",
  ...Object.keys(pageInfo),
  ...crops.map((c) => `/seeds/${c.slug}`),
  ...varieties.map((v) => `/seeds/${v.crop}/${v.slug}`),
  ...resourceItems.map((r) => `/resources/${r.slug}`),
  ...news.map((a) => `/insights/${a.slug}`),
];
