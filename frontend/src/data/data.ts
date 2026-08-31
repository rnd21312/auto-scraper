export const siteInfo = {
  name: "A&A Autowreckers & Metals",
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

export const faqItems = [
  {
    q: "What metals does A&A buy?",
    a: "A&A purchases a range of ferrous and non-ferrous scrap materials. Contact the yard for confirmation on specific material grades.",
  },
  {
    q: "Do you buy scrap from the public?",
    a: "Yes. Members of the public can bring accepted scrap metal to the Barrie yard.",
  },
  {
    q: "How is scrap weighed?",
    a: "A&A uses a scale-based process to determine material quantity and valuation.",
  },
  {
    q: "Do you provide commercial pickup?",
    a: "Commercial and industrial pickup is available subject to material type, quantity and location.",
  },
  {
    q: "Do you buy spare parts or tires?",
    a: "No. A&A does not buy spare parts or tires. The business focuses on scrap metal and qualifying end-of-life vehicles for recycling.",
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

export const footerColumns = [
  {
    heading: "WHAT WE BUY",
    links: [
      { label: "Ferrous", href: "#" },
      { label: "Non-Ferrous", href: "#" },
      { label: "Vehicles", href: "#" },
      { label: "Batteries", href: "#" },
      { label: "Catalytic Converters", href: "#" },
    ],
  },
  {
    heading: "SERVICES",
    links: [
      { label: "Public Drop-Off", href: "#" },
      { label: "Commercial Pickup", href: "#" },
      { label: "Bin Services", href: "#" },
      { label: "Vehicle Pickup", href: "#" },
    ],
  },
  {
    heading: "COMPANY",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#careers" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export const footerBottom = {
  copyright: "© A&A Autowreckers & Metals",
  legal: "Privacy · Terms",
};

export const locationActions = [
  { label: "Directions ↗", href: "#", variant: "dark" as const },
  { label: "Call ↗", href: "#", variant: "outline" as const },
  { label: "Email ↗", href: "#", variant: "outline" as const },
];
