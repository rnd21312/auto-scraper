export const siteInfo = {
  name: "A&A Metals",
  shortName: "A&A",
  tagline: "Barrie, Ontario · Est. 1993",
  description:
    "A&A Autowreckers & Metals buys and recycles ferrous and non-ferrous scrap metal, end-of-life vehicles, batteries and catalytic converters in Barrie, Ontario.",
  address: {
    line1: "456 Tiffin Street",
    line2: "Barrie, Ontario",
    postalCode: "L4N 9W8",
    country: "Canada",
  },
  contact: {
    phoneFormatted: "705-333-3355",
    phoneDisplay: "(705) 333-3355",
    phoneRaw: "17053333355",
    email: "info@barrieautowreckers.ca",
    hours: "Mon–Fri 8–5 · Sat 8–1",
  },
};

export const navLinks = [
  { label: "What We Buy", href: "#what-we-buy" },
  { label: "Commercial", href: "#commercial" },
  { label: "Vehicles", href: "#vehicles" },
  { label: "Pricing", href: "#pricing" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#location" },
];

export const navCta = { label: "Get Pricing ↗", href: "#pricing" };

export const tickerItems = [
  "SCRAP METAL",
  "FERROUS + NON-FERROUS",
  "INDUSTRIAL",
  "DEALERS",
  "PUBLIC",
  "VEHICLE RECYCLING",
  "BINS + PICKUP",
];

export const heroContent = {
  eyebrow: "Barrie, Ontario · Est. 1993",
  titleLines: ["Metal in.", "Value out."],
  description:
    "Recycling metal and end-of-life vehicles for businesses, dealers, independent suppliers and the public across Barrie and Simcoe County.",
  actions: [
    { label: "Sell Your Scrap ↗", href: "#what-we-buy", variant: "dark" as const },
    { label: "Sell Your Vehicle ↗", href: "#vehicles", variant: "outline" as const },
    { label: "Commercial Services ↗", href: "#commercial", variant: "outline" as const },
  ],
  labels: ["STEEL", "COPPER", "ALUMINUM", "BRASS", "VEHICLES"],
  stat: { value: "Since 1993", caption: "Barrie recycling yard" },
};

export const introServices = [
  {
    idx: "01 / METALS",
    title: "Scrap Metal",
    description: "Ferrous and non-ferrous metal purchased at our Barrie yard.",
    cta: "Explore Metals ↗",
    href: "#what-we-buy",
    variant: "light" as const,
  },
  {
    idx: "02 / VEHICLES",
    title: "Vehicle Recycling",
    description: "Unwanted, damaged, non-running and end-of-life vehicles.",
    cta: "Sell a Vehicle ↗",
    href: "#vehicles",
    variant: "dark" as const,
  },
  {
    idx: "03 / COMMERCIAL",
    title: "Commercial Scrap",
    description: "Recurring material from contractors, dealers, businesses and suppliers.",
    cta: "Commercial Services ↗",
    href: "#commercial",
    variant: "light" as const,
  },
  {
    idx: "04 / LOGISTICS",
    title: "Bins & Pickup",
    description: "Container and collection options for qualifying commercial material.",
    cta: "Request Service ↗",
    href: "#commercial",
    variant: "green" as const,
  },
];

export const customerTypes = [
  {
    idx: "01",
    title: "Industrial",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    alt: "Industrial recycling",
    description: "Reliable recycling solutions for recurring or high-volume scrap streams.",
    features: ["Commercial pickup", "Scrap bins", "Recurring scheduling", "Volume handling"],
    cta: "Explore Commercial Solutions ↗",
    href: "#commercial",
  },
  {
    idx: "02",
    title: "Dealers",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80",
    alt: "Automotive dealer",
    description: "Automotive businesses, dealers and recurring suppliers get a dependable recycling partner.",
    features: ["Vehicle acquisition", "Automotive metals", "Catalytic converters", "Batteries"],
    cta: "Become an A&A Partner ↗",
    href: "#commercial",
  },
  {
    idx: "03",
    title: "Public",
    image: "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=1200&q=80",
    alt: "Public recycling customer",
    description: "Bring accepted scrap directly to the Barrie yard for a straightforward recycling experience.",
    features: ["Scrap-metal drop-off", "Vehicle recycling", "Transparent weighing", "Simple yard access"],
    cta: "Visit the Barrie Yard ↗",
    href: "#location",
  },
];

export type MaterialCategory = "all" | "ferrous" | "nonferrous" | "automotive" | "specialty";

export const materialTabs: { label: string; value: MaterialCategory }[] = [
  { label: "ALL", value: "all" },
  { label: "FERROUS", value: "ferrous" },
  { label: "NON-FERROUS", value: "nonferrous" },
  { label: "AUTOMOTIVE", value: "automotive" },
  { label: "SPECIALTY", value: "specialty" },
];

export const materials = [
  { name: "Steel", cat: "ferrous", group: "Ferrous", status: "ACCEPTED" as const },
  { name: "Cast Iron", cat: "ferrous", group: "Ferrous", status: "ACCEPTED" as const },
  { name: "Copper", cat: "nonferrous", group: "Non-Ferrous", status: "ACCEPTED" as const },
  { name: "Aluminum", cat: "nonferrous", group: "Non-Ferrous", status: "ACCEPTED" as const },
  { name: "Brass", cat: "nonferrous", group: "Non-Ferrous", status: "ACCEPTED" as const },
  { name: "Stainless Steel", cat: "nonferrous", group: "Non-Ferrous", status: "ACCEPTED" as const },
  { name: "Electric Motors", cat: "specialty", group: "Specialty", status: "ACCEPTED" as const },
  { name: "Insulated Wire", cat: "nonferrous", group: "Non-Ferrous", status: "ACCEPTED" as const },
  { name: "Radiators", cat: "nonferrous", group: "Non-Ferrous", status: "ACCEPTED" as const },
  { name: "Compressors", cat: "specialty", group: "Specialty", status: "ACCEPTED" as const },
  { name: "Catalytic Converters", cat: "automotive specialty", group: "Automotive", status: "CONTACT US" as const },
  { name: "Batteries", cat: "automotive specialty", group: "Automotive / Industrial", status: "CONTACT US" as const },
  { name: "Vehicles", cat: "automotive", group: "End-of-Life", status: "ACCEPTED" as const },
];

export const pricingMaterials = ["Copper", "Aluminum", "Brass", "Steel", "Stainless Steel"];

export const yardSteps = [
  { n: "01", title: "ARRIVE", copy: "Enter the Barrie yard." },
  { n: "02", title: "FIRST WEIGH", copy: "Loaded vehicle enters the scale." },
  { n: "03", title: "UNLOAD", copy: "Unload accepted material." },
  { n: "04", title: "SECOND WEIGH", copy: "Return to the scale." },
  { n: "05", title: "VALUE", copy: "Weight difference determines material quantity." },
  { n: "06", title: "COMPLETE", copy: "Finish the transaction." },
];

export const flowSteps = [
  { n: "01", title: "Collect", copy: "Material arrives from suppliers." },
  { n: "02", title: "Weigh", copy: "Quantity is recorded." },
  { n: "03", title: "Sort", copy: "Material streams are separated." },
  { n: "04", title: "Process", copy: "Scrap is prepared." },
  { n: "05", title: "Aggregate", copy: "Volumes are consolidated." },
  { n: "06", title: "Recycle", copy: "Material re-enters supply chains." },
];

export const commercialContent = {
  dark: {
    eyebrow: "Commercial solutions",
    titleLines: ["Scrap isn't waste.", "It's inventory."],
    description: "Built for organizations generating metal repeatedly.",
    tags: ["CONTRACTORS", "MANUFACTURERS", "SCRAP COLLECTORS", "AUTO SHOPS", "DEALERS", "INDUSTRIAL FACILITIES"],
    cta: "Talk to Commercial ↗",
  },
  bin: {
    eyebrow: "Bins & pickup",
    title: "Bins that keep material moving.",
    description: "Scrap-metal bins, waste bins and collection solutions for qualifying commercial applications.",
    cta: "Request a Bin ↗",
  },
};

export const vehicleContent = {
  eyebrow: "Vehicle recycling",
  title: "Have a vehicle taking up space?",
  description:
    "We purchase qualifying unwanted, damaged, non-running and end-of-life vehicles. Pickup and towing may be available when vehicle and location requirements are met.",
  steps: [
    { n: "01", copy: "Tell us about the vehicle." },
    { n: "02", copy: "Receive an offer." },
    { n: "03", copy: "Arrange pickup/drop-off." },
    { n: "04", copy: "Vehicle enters recycling." },
  ],
  cta: "Get a Vehicle Quote ↗",
  explodeLabels: [
    { cls: "el1", label: "STEEL BODY" },
    { cls: "el2", label: "ALUMINUM" },
    { cls: "el3", label: "COPPER WIRING" },
    { cls: "el4", label: "BATTERY / CATALYTIC" },
  ],
};

export const whyAABento = [
  { eyebrow: "Since 1993", title: "Established in Barrie", description: "Decades of local recycling operation." },
  { title: "Metal + Vehicles", description: "Multiple recycling streams under one operation." },
  { title: "Commercial + Public", description: "Built for B2B suppliers and public sellers." },
  { title: "Transparent Weighing", description: "Clear scale-based material handling." },
  { eyebrow: "Logistics", title: "Pickup Capability", description: "Pickup support for qualifying material and vehicles." },
  { title: "Physical Yard", description: "A real Barrie recycling operation." },
];

export const materialIdentifierResults = [
  { name: "Copper Wire", group: "Non-Ferrous" },
  { name: "Electric Motor", group: "Specialty" },
  { name: "Steel Beam", group: "Ferrous" },
];

export const careersJobs = [
  { title: "Yard Operations", description: "Scale, sorting, equipment and general yard roles." },
  { title: "Transportation", description: "Commercial driving, towing and pickup teams." },
  { title: "Automotive", description: "Vehicle processing and recycling support." },
  { title: "Customer & Commercial", description: "Yard support, administration and commercial relationships." },
];

export const loopNodes = [
  { cls: "n1", label: "OLD VEHICLE" },
  { cls: "n2", label: "SCRAP" },
  { cls: "n3", label: "SORTING" },
  { cls: "n4", label: "PROCESSING" },
  { cls: "n5", label: "RAW METAL" },
  { cls: "n6", label: "NEW PRODUCT" },
];

export type FaqCategory = "all" | "general" | "pricing" | "commercial";

export const faqCategories: { label: string; value: FaqCategory }[] = [
  { label: "All", value: "all" },
  { label: "General", value: "general" },
  { label: "Pricing & Weighing", value: "pricing" },
  { label: "Commercial", value: "commercial" },
];

export const faqItems: { q: string; a: string; category: Exclude<FaqCategory, "all"> }[] = [
  {
    q: "What metals does A&A buy?",
    a: "A&A purchases a range of ferrous and non-ferrous scrap materials. Contact the yard for confirmation on specific material grades.",
    category: "general",
  },
  {
    q: "Do you buy scrap from the public?",
    a: "Yes. Members of the public can bring accepted scrap metal to the Barrie yard.",
    category: "general",
  },
  {
    q: "How is scrap weighed?",
    a: "A&A uses a scale-based process to determine material quantity and valuation.",
    category: "pricing",
  },
  {
    q: "Do you provide commercial pickup?",
    a: "Commercial and industrial pickup is available subject to material type, quantity and location.",
    category: "commercial",
  },
  {
    q: "Do you buy spare parts or tires?",
    a: "No. A&A does not buy spare parts or tires. The business focuses on scrap metal and qualifying end-of-life vehicles for recycling.",
    category: "general",
  },
];

export const finalCtaContent = {
  eyebrow: "A&A Autowreckers & Metals",
  titleLines: ["Metal.", "Vehicles.", "Bins.", "One recycling partner."],
  description: "Whether you're bringing one load or managing a recurring scrap stream, start with A&A.",
  actions: [
    { label: "Get Current Pricing ↗", href: "#pricing", variant: "dark" as const },
    { label: "Visit the Yard ↗", href: "#location", variant: "outline" as const },
    { label: "Sell Your Vehicle ↗", href: "#vehicles", variant: "outline" as const },
  ],
};

export const footerCta = {
  heading: "Have metal ready to move?",
  description: "Tell the yard what you have. We'll help confirm drop-off, pickup, bins or a recurring account.",
  ctaLabel: "Request Service",
};

export const footerStatus = [
  { label: "Barrie yard active", live: true },
  { value: "2×", label: "transparent scale weights" },
  { value: "14–40 ft", label: "bin programs" },
  { value: "1993", label: "established locally" },
];

export const footerServiceLinks = [
  { label: "Public Scrap Drop-Off", href: "#hero" },
  { label: "Commercial Scrap Pickup", href: "#hero" },
  { label: "Industrial Scrap Pickup", href: "#hero" },
  { label: "Scrap-Metal Bins", href: "#hero" },
  { label: "Vehicle Pickup", href: "#hero" },
];

export const footerPageLinks = [
  { label: "Pricing", href: "#pricing" },
  { label: "What We Buy", href: "#what-we-buy" },
  { label: "Commercial", href: "#commercial" },
  { label: "Vehicles", href: "#vehicles" },
  { label: "Service Areas", href: "#service-areas" },
  { label: "About A&A", href: "#about" },
  { label: "Contact", href: "#location" },
];

export const footerBadges = [
  { icon: "recycle" as const, label: "Metal first" },
  { icon: "check" as const, label: "Physical yard" },
];

export const footerBottom = {
  lines: [
    "© 2026 A&A Autowreckers & Metals",
    "Scrap metal · Commercial service · Vehicle recycling",
    "Barrie & Simcoe County",
  ],
};

export const locationActions = [
  { label: "Directions ↗", href: "#", variant: "dark" as const },
  { label: "Call ↗", href: "#", variant: "outline" as const },
  { label: "Email ↗", href: "#", variant: "outline" as const },
];

export const quoteFormOptions = {
  materialStreams: ["Ferrous metal", "Non-ferrous metal", "Mixed scrap", "End-of-life vehicle", "Other"],
  services: ["Public drop-off", "Commercial pickup", "Industrial pickup", "Scrap-metal bin", "Waste bin", "Vehicle pickup"],
  timings: ["As soon as available", "This week", "Recurring service", "Planning ahead"],
};

export const quoteFormContent = {
  kicker: "Service inquiry",
  title: "What are you bringing?",
  timeEstimate: "30 sec",
  secureNote: "Final acceptance and pricing are confirmed by A&A.",
  submitLabel: "Send inquiry",
  continueLabel: "Continue",
  success: {
    title: "Your inquiry is in.",
    description:
      "The Barrie yard team will follow up to confirm material, service options and current market pricing.",
    resetCta: "Send another inquiry",
  },
};

export const metalStreamsSection = {
  eyebrow: "Metal streams",
  heading: "Metal streams accepted at the Barrie yard.",
  guideCta: "View full material guide ↗",
  materialCta: "Ask about this material ↗",
  panelBadge: "A&A material stream",
  panelFooterNote: "Drop-off or arranged pickup",
  weightLabel: "Typical weight",
  conditionLabel: "Typical condition",
};

export interface MetalStreamCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  typicalWeight: string;
  typicalCondition: string;
  image: string;
  bulletPoints: string[];
}

export const metalStreamCategories: MetalStreamCategory[] = [
  {
    id: "ferrous-metals",
    title: "Ferrous Metals",
    subtitle: "The primary material stream",
    description:
      "Steel, structural steel, plate, sheet metal, heavy melt, cast iron, auto cast and white goods purchased by grade and net weight.",
    typicalWeight: "Per ton / net scale weight",
    typicalCondition: "Sorted grade and preparation",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=85",
    bulletPoints: ["P&S 4' · $350/metric tonne", "#1 Heavy Melt · $300/metric tonne", "Shred · $220/metric tonne"],
  },
  {
    id: "non-ferrous-metals",
    title: "Non-Ferrous Metals",
    subtitle: "Higher-value separated materials",
    description:
      "Copper, copper wire, insulated wire, aluminum, brass, bronze, stainless steel, lead, zinc and qualifying radiators.",
    typicalWeight: "By grade and net weight",
    typicalCondition: "Clean or mixed material",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
    bulletPoints: ["Copper and insulated wire", "Aluminum and stainless steel", "Brass, bronze, lead and zinc"],
  },
  {
    id: "catalytic-converters",
    title: "Catalytic Converters",
    subtitle: "Supporting automotive stream",
    description:
      "Qualifying catalytic converters are purchased with traceable origin and valued according to unit, condition and current precious-metal markets.",
    typicalWeight: "Unit-specific valuation",
    typicalCondition: "Qualifying, traceable units",
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1200&q=85",
    bulletPoints: ["Condition-based valuation", "Market-sensitive pricing", "Commercial supplier inquiries welcome"],
  },
  {
    id: "batteries-motors",
    title: "Batteries, Motors & Compressors",
    subtitle: "Supporting recyclable materials",
    description:
      "Qualifying automotive and industrial batteries, electric motors and compressors support the yard's broader material intake.",
    typicalWeight: "By unit, grade or weight",
    typicalCondition: "Qualifying material",
    image: "https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=1200&q=85",
    bulletPoints: ["Automotive and truck batteries", "Industrial batteries", "Electric motors and compressors"],
  },
  {
    id: "end-of-life-vehicles",
    title: "End-of-Life Vehicles",
    subtitle: "Vehicle recycling, not parts retail",
    description:
      "Complete and incomplete qualifying vehicles are purchased for responsible depollution, metal recovery and recycling.",
    typicalWeight: "Complete or incomplete vehicle",
    typicalCondition: "Any qualifying end-of-life state",
    image: "/images/hero-tow-truck.webp",
    bulletPoints: ["Vehicle pickup by arrangement", "Ownership details required", "Metal recovery and responsible processing"],
  },
];

export type ProcessIconKey = "scale" | "truck" | "dollar" | "flame" | "car" | "check" | "trending" | "map";

export const loadedWeightProcess = {
  eyebrow: "Loaded weight to payout",
  heading: "From loaded weight to final transaction.",
  noteBadge: "Transparent weighing",
  note: "Before you arrive: separate materials when practical, secure the load, and bring valid identification. Call ahead for vehicles, converters, batteries, bins or large commercial loads.",
  steps: [
    {
      number: "01",
      title: "Drive In & Weigh",
      timing: "Loaded scale weight",
      description:
        "Enter the Barrie yard during business hours and follow staff direction to the scale. Your loaded weight is recorded before unloading.",
      icon: "scale" as ProcessIconKey,
    },
    {
      number: "02",
      title: "Unload & Reweigh",
      timing: "Net material weight",
      description:
        "Materials are unloaded safely, sorted by grade where required, and the vehicle returns to the scale for an empty weight.",
      icon: "truck" as ProcessIconKey,
    },
    {
      number: "03",
      title: "Complete the Transaction",
      timing: "Clear yard settlement",
      description:
        "Net quantity and material grade are confirmed, current market-based value is applied, and the transaction is completed.",
      icon: "dollar" as ProcessIconKey,
    },
  ],
};

export const valueFactorsSection = {
  eyebrow: "Pricing basics",
  heading: "What determines scrap-metal value?",
  description:
    "Value is based on verified weight, material grade, preparation, contamination and current commodity markets.",
  factors: [
    {
      title: "Verified Weight",
      description: "Net scale weight — loaded weight minus empty weight — is the starting point for every valuation.",
      impact: "Primary factor",
      icon: "scale" as ProcessIconKey,
    },
    {
      title: "Furnace-Ready Condition",
      description: "Clean, sorted and properly prepared material is worth more than mixed or contaminated loads.",
      impact: "Higher value",
      icon: "flame" as ProcessIconKey,
    },
    {
      title: "Vehicle & Component Type",
      description: "For vehicles and components, make, condition and completeness affect the offer.",
      impact: "Unit-specific",
      icon: "car" as ProcessIconKey,
    },
    {
      title: "Grade Verification",
      description: "Ferrous, non-ferrous, automotive and specialty streams are confirmed by grade before pricing.",
      impact: "Confirmed on-site",
      icon: "check" as ProcessIconKey,
    },
    {
      title: "Commodity Markets",
      description: "Scrap pricing tracks ferrous and non-ferrous commodity markets, which move daily.",
      impact: "Changes daily",
      icon: "trending" as ProcessIconKey,
    },
    {
      title: "Yard & Logistics",
      description: "Drop-off at the Barrie yard versus arranged pickup can affect net value on larger loads.",
      impact: "Regional factor",
      icon: "map" as ProcessIconKey,
    },
  ],
};

export const recyclingNetworkSection = {
  eyebrow: "The bigger picture",
  heading: "From local scrap to larger recycling networks.",
  description:
    "Material is received, weighed, sorted, processed, aggregated and prepared for the next stage of recycling.",
  cta: "Plan my scrap service ↗",
  steps: [
    { step: 1, title: "Intake & Receiving", badge: "At the yard", desc: "Material arrives from suppliers, public and commercial accounts and is logged at intake." },
    { step: 2, title: "Weighing & Verification", badge: "Scale process", desc: "Net weight is confirmed through the two-weigh scale process before valuation." },
    { step: 3, title: "Sorting & Grading", badge: "By material", desc: "Ferrous, non-ferrous, automotive and specialty streams are separated and graded." },
    { step: 4, title: "Processing & Preparation", badge: "Yard operations", desc: "Material is prepared to meet mill and buyer specifications." },
    { step: 5, title: "Aggregation", badge: "Volume building", desc: "Processed material is consolidated into shippable volumes." },
    { step: 6, title: "Onward to Recycling Networks", badge: "Next stage", desc: "Aggregated material moves to larger recycling and manufacturing networks for reuse." },
  ],
};

export const beforeAfterSection = {
  eyebrow: "Before you visit",
  heading: "Know what to bring before you visit.",
  cta: "Ask before you visit ↗",
  excluded: {
    title: "These items are outside A&A's buying program",
    items: ["Spare parts", "Used auto parts", "Tires", "Used tires"],
  },
  included: {
    title: "Common material streams we purchase",
    items: [
      "Steel, cast iron and structural metal",
      "Copper, wire, aluminum, brass and stainless",
      "Motors, compressors, radiators and batteries",
      "Qualifying catalytic converters and end-of-life vehicles",
    ],
  },
};

export const serviceAreasSection = {
  eyebrow: "Where we serve",
  heading: "Select a municipality on the Simcoe map.",
  description:
    "Click a real municipal boundary to see local coverage, postal information and the A&A route serving your material.",
  loadingLabel: "Drawing municipal borders…",
  statusLabel: "Service active",
  coverageNote: "Pickup or bin by arrangement",
  hoursNote: "Mon–Fri 8–5 · Sat 8–1",
  noteTitle: "Barrie yard + arranged service",
  note:
    "Drop off at 456 Tiffin Street or ask about pickup and bins for qualifying material and locations.",
  cta: "Request service ↗",
};

export interface ServiceArea {
  name: string;
  sourceName: string;
  region: string;
  postals: string;
  nearby: string;
  labelLines?: string[];
  smallLabel?: boolean;
}

export const serviceAreas: ServiceArea[] = [
  { name: "Barrie", sourceName: "CITY OF BARRIE", region: "Barrie Yard", postals: "L4M · L4N", nearby: "456 Tiffin Street · Public drop-off, commercial accounts and vehicle intake." },
  { name: "Innisfil", sourceName: "TOWN OF INNISFIL", region: "South Simcoe", postals: "L9S", nearby: "Alcona, Stroud, Cookstown and surrounding Innisfil communities." },
  { name: "Essa", sourceName: "TOWNSHIP OF ESSA", region: "Simcoe County", postals: "L0M", nearby: "Angus, Thornton, Baxter and the Township of Essa.", smallLabel: true },
  { name: "Springwater", sourceName: "TOWNSHIP OF SPRINGWATER", region: "Central Simcoe", postals: "L0L · L4M", nearby: "Midhurst, Minesing, Elmvale and Springwater Township.", smallLabel: true },
  { name: "Orillia", sourceName: "CITY OF ORILLIA", region: "North Simcoe", postals: "L3V", nearby: "Orillia and communities around the north shore of Lake Simcoe." },
  { name: "Oro-Medonte", sourceName: "TOWNSHIP OF ORO-MEDONTE", region: "Central Simcoe", postals: "L0L · L3V", nearby: "Oro-Medonte communities between Barrie and Orillia.", smallLabel: true },
  { name: "Bradford West Gwillimbury", sourceName: "TOWN OF BRADFORD WEST GWILLIMBURY", region: "South Simcoe", labelLines: ["Bradford West", "Gwillimbury"], postals: "L3Z", nearby: "Bradford and Bradford West Gwillimbury.", smallLabel: true },
  { name: "New Tecumseth", sourceName: "TOWN OF NEW TECUMSETH", region: "South Simcoe", labelLines: ["New", "Tecumseth"], postals: "L9R", nearby: "Alliston, Beeton, Tottenham and New Tecumseth.", smallLabel: true },
  { name: "Wasaga Beach", sourceName: "TOWN OF WASAGA BEACH", region: "West Simcoe", labelLines: ["Wasaga", "Beach"], postals: "L9Z", nearby: "Wasaga Beach and surrounding west Simcoe communities.", smallLabel: true },
  { name: "Collingwood", sourceName: "TOWN OF COLLINGWOOD", region: "Georgian Bay", postals: "L9Y", nearby: "Collingwood and nearby Georgian Bay commercial routes.", smallLabel: true },
  { name: "Midland", sourceName: "TOWN OF MIDLAND", region: "North Simcoe", postals: "L4R", nearby: "Midland, Penetanguishene and nearby North Simcoe routes." },
  { name: "Penetanguishene", sourceName: "TOWN OF PENETANGUISHENE", region: "North Simcoe", postals: "L9M", nearby: "Penetanguishene and surrounding North Simcoe routes.", smallLabel: true },
  { name: "Tiny", sourceName: "TOWNSHIP OF TINY", region: "North Simcoe", postals: "L0L · L9M", nearby: "Tiny Township and Georgian Bay shoreline communities.", smallLabel: true },
  { name: "Tay", sourceName: "TOWNSHIP OF TAY", region: "North Simcoe", postals: "L0K", nearby: "Tay Township, Port McNicoll, Victoria Harbour and Waubaushene.", smallLabel: true },
  { name: "Severn", sourceName: "TOWNSHIP OF SEVERN", region: "North Simcoe", postals: "L0K · L3V", nearby: "Severn Township and communities north of Orillia.", smallLabel: true },
  { name: "Ramara", sourceName: "TOWNSHIP OF RAMARA", region: "East Simcoe", postals: "L0K", nearby: "Ramara Township and communities east of Lake Simcoe.", smallLabel: true },
  { name: "Clearview", sourceName: "TOWNSHIP OF CLEARVIEW", region: "West Simcoe", postals: "L0M", nearby: "Clearview Township, Stayner and Creemore.", smallLabel: true },
  { name: "Adjala-Tosorontio", sourceName: "TOWNSHIP OF ADJALA-TOSORONTIO", region: "South Simcoe", labelLines: ["Adjala-", "Tosorontio"], postals: "L0G · L9R", nearby: "Adjala-Tosorontio and surrounding rural suppliers.", smallLabel: true },
];

export const aboutSection = {
  eyebrow: "About A&A Autowreckers & Metals",
  headingLines: ["Built on scrap.", "Backed by decades."],
  paragraphs: [
    "A&A Autowreckers & Metals is a Barrie recycling operation buying and processing ferrous and non-ferrous scrap, end-of-life vehicles, batteries and catalytic converters since 1993.",
    "From the scale to sorting, grading and pickup, every material stream is handled by a team that understands the yard, the equipment and what buyers and suppliers across Simcoe County need.",
  ],
  actions: [
    { label: "Get In Touch ↗", href: "#location", variant: "dark" as const },
    { label: "View Services ↗", href: "#what-we-buy", variant: "outline" as const },
  ],
  image: "/images/hero-tow-truck.webp",
  imageAlt: "A&A Autowreckers & Metals recycling equipment in Barrie, Ontario",
  badge: {
    value: "Since 1993",
    title: "Built on Experience",
    description: "Serving businesses, dealers and the public across Barrie and Simcoe County.",
  },
  stats: [
    { target: 20, suffix: "+", unit: "Years", label: "Industry Experience" },
    { target: 4, suffix: "M+", unit: "Tons", label: "Scrap Processed Annually" },
    { target: 20, suffix: "+", unit: "People", label: "Skilled Team" },
    { target: 88, suffix: "%", label: "User Satisfaction" },
    { target: 18, suffix: "%", label: "Increase in Reservation Efficiency" },
  ],
};
