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
/** The company's own Google Maps listing, so one tap opens directions. */
export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=TOCEK%20INVESTMENTS%20-%20ZADZAMATURA&query_place_id=ChIJmR7EQ6yrMRkRS7geOY9Ye2M";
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
      "Macia is a white, early maturing sorghum with excellent milling qualities, ideal for drought-prone areas. SV4 is also available.",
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
    image: "finger-millet-photo",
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
  /** The pack on the shelf, cut out from the client's product photograph. */
  pack?: string;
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
    "pack": "pack-okashana",
    "packaging": "2 kg",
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
    "pack": "pack-macia",
    "packaging": "2 kg",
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
    "slug": "sv4",
    "name": "SV4",
    "crop": "sorghum",
    "description": "Certified sorghum seed. Ask the agronomy team for its days to maturity and full technical information.",
    "source": "/resources/product-guide",
    "photo": "pack-sv4",
    "pack": "pack-sv4",
    "packaging": "2 kg"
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
    "pack": "pack-cbc2",
    "packaging": "2 kg and 5 kg",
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
    "pack": "pack-peredovik",
    "packaging": "2 kg and 5 kg",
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
/** "75 to 88 days": the published range across a crop's varieties. */
export function cropDays(slug: string) {
  const days = varieties.filter((v) => v.crop === slug).flatMap((v) => v.days || []);
  if (!days.length) return null;
  const min = Math.min(...days.map((d) => d.min)),
    max = Math.max(...days.map((d) => d.max));
  return min === max ? `${min}` : `${min} to ${max}`;
}
/** Packs the client chose to feature, in shelf order. */
export const topSellers = ["macia", "cbc2", "peredovik", "okashana", "sv4"].map(
  (slug) => varieties.find((v) => v.slug === slug)!,
);
/** Retailers named by the client. Stock changes, so every entry says to call first. */
export const stockists: { name: string; where: string }[] = [
  { name: "Farm & City Centre", where: "Nationwide" },
  { name: "N. Richards Group Wholesale", where: "Nationwide" },
  { name: "Omnia Holdings", where: "Nationwide" },
  { name: "Farmshop", where: "Nationwide" },
  { name: "Kurima Centre", where: "Nationwide" },
  { name: "Farmer’s Choice", where: "Nationwide" },
  { name: "Farmbiz", where: "Nationwide" },
  { name: "Bhola Mega Mart", where: "Nationwide" },
  { name: "Profeeds", where: "Nationwide" },
  { name: "Expert Choice Agrochemicals", where: "Harare and Bulawayo" },
];
export const faqs = [
  { q: "How long do your varieties take to mature?", a: "From 75 days for CBC2 cowpeas to 138 days for Dande wheat in the highveld. Each variety page starts with its published days to physiological maturity, and the season planner turns those days into dates.", href: "/#season-planner", link: "Open the season planner" },
  { q: "Which varieties suit dry areas?", a: "CBC2 cowpeas, Okashana pearl millet, Macia sorghum, and the maize hybrids ZS265, ZD 651, ZD 621 and ZD 509 are all published with drought tolerance or for drought-prone areas. Your regional agronomist can confirm the best fit for your soil and season.", href: "/resources/product-guide", link: "Compare the varieties" },
  { q: "Where can I buy Zadzamatura seed?", a: "Through agricultural retailers around Zimbabwe, or by contacting our team. Stock differs from branch to branch, so call before you travel.", href: "/stockists", link: "See our stockists" },
  { q: "What pack sizes do you sell?", a: "Macia sorghum, SV4 sorghum and Okashana pearl millet come in 2 kg packs. CBC2 cowpeas and sunflower come in 2 kg and 5 kg packs. Ask the team about pack sizes for other crops and about bulk quantities.", href: "/top-sellers", link: "See the packs" },
  { q: "Can I request a bulk quotation?", a: "Yes. Choose “Bulk orders” in the enquiry form and tell us the crop, variety, quantity, delivery place and date. Prices and availability are confirmed directly.", href: "/contact?interest=Bulk%20orders", link: "Request a quotation" },
  { q: "Do you also sell chemicals?", a: "Yes. Tocek supplies agrochemicals alongside seed. Contact the team for the current product list, registration details and official labels.", href: "/solutions/agricultural-products", link: "Seed and chemicals" },
  { q: "Is the published yield guaranteed?", a: "No. Yield potential shows what a variety can reach under good conditions. Rainfall, soil, fertility, pests and management all affect your result.", href: "/resources/understanding-technical-sheets", link: "How to read a technical sheet" },
  { q: "Do you work outside Zimbabwe?", a: "Yes. Besides Zimbabwe, we are present in Mozambique, Botswana, Zambia and Rwanda. Tell us your country and what you need, and the team will take it from there.", href: "/global-presence", link: "See where we are" },
  { q: "Where are you based?", a: "Plot K, Observatory Farm, Glenara Road, Mount Hampden, Harare.", href: mapsUrl, link: "Open in Google Maps" },
];
export const nav: { label: string; href: string; children?: [string, string][] }[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/seeds",
    children: [
      ["Browse by crop", "/seeds"],
      ["Top selling products", "/top-sellers"],
      ["Seed variety guide", "/resources/product-guide"],
      ["Seed and chemicals", "/solutions/agricultural-products"],
    ],
  },
  { label: "Our stockists", href: "/stockists" },
  {
    label: "About us",
    href: "/about",
    children: [
      ["Who we are", "/about"],
      ["Our story", "/about/our-story"],
      ["Our values", "/about/our-values"],
      ["Our field team", "/about/our-team"],
      ["Our solutions", "/solutions"],
      ["Careers", "/careers"],
    ],
  },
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
      ["Where we are", "/global-presence"],
      ["Partnerships", "/partnerships"],
      ["Distribution enquiries", "/distribution"],
    ],
  },
  {
    label: "Media",
    href: "/media",
    children: [
      ["Photos & events", "/media"],
      ["News & updates", "/insights"],
      ["Farmer resources", "/resources"],
    ],
  },
  { label: "FAQ", href: "/faq" },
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
    "/top-sellers": { title: "Top selling products", description: "Zadzamatura seed packs: Macia and SV4 sorghum, CBC2 cowpeas, sunflower and Okashana pearl millet." },
    "/stockists": { title: "Our stockists", description: "Where to buy Zadzamatura seed in Zimbabwe, with map links to find a branch near you." },
    "/about/our-team": { title: "Our field team", description: "Zadzamatura sales agronomists in eight regions of Zimbabwe, with direct phone numbers." },
    "/careers": { title: "Careers", description: "Work with Zadzamatura in agronomy, seed production, processing and research." },
    "/media": { title: "Media", description: "Photographs from Zadzamatura fields and events." },
    "/faq": { title: "Frequently asked questions", description: "Answers on maturity, dry-area varieties, pack sizes, stockists and bulk orders." },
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
      description: "Zimbabwe, Mozambique, Botswana, Zambia and Rwanda.",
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
