export const siteInfo = {
  name: 'A&A Metals',
  shortName: 'A&A',
  tagline: 'Barrie, Ontario · Est. 1993',
  description: 'A&A Autowreckers & Metals buys and recycles ferrous and non-ferrous scrap metal, end-of-life vehicles, batteries and catalytic converters in Barrie, Ontario.',
  address: {
    line1: '456 Tiffin Street',
    line2: 'Barrie, Ontario',
    postalCode: 'L4N 9W8',
    country: 'Canada',
  },
  contact: {
    phoneFormatted: '705-333-3355',
    phoneDisplay: '(705) 333-3355',
    phoneRaw: '17053333355',
    email: 'info@barrieautowreckers.ca',
    hours: 'Mon–Fri 8–5 · Sat 8–1',
  },
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const navCta = { label: 'Get Pricing', href: '/pricing' };

export const heroContent = {
  eyebrow: 'Barrie, Ontario · Est. 1993',
  titleLines: ['Metal in.', 'Value out.'],
  description: 'Recycling metal and end-of-life vehicles for businesses, dealers, independent suppliers and the public across Barrie and Simcoe County.',
  actions: [
    { label: 'Sell Your Scrap ↗', href: '/#what-we-buy', variant: 'dark' as const },
    { label: 'Sell Your Vehicle ↗', href: '/#what-we-buy', variant: 'outline' as const },
    { label: 'Commercial Services ↗', href: '/services', variant: 'outline' as const },
  ],
};

export const quoteFormOptions = {
  materialStreams: ['Ferrous metal', 'Non-ferrous metal', 'Mixed scrap', 'End-of-life vehicle', 'Other'],
  services: ['Public drop-off', 'Commercial pickup', 'Industrial pickup', 'Scrap-metal bin', 'Waste bin', 'Vehicle pickup'],
  timings: ['As soon as available', 'This week', 'Recurring service', 'Planning ahead'],
};

export const quoteFormContent = {
  kicker: 'Service inquiry',
  title: 'What are you bringing?',
  timeEstimate: '30 sec',
  secureNote: 'Final acceptance and pricing are confirmed by A&A.',
  submitLabel: 'Send inquiry',
  continueLabel: 'Continue',
  success: {
    title: 'Your inquiry is in.',
    description: 'The Barrie yard team will follow up to confirm material, service options and current market pricing.',
    resetCta: 'Send another inquiry',
  },
};

export const introServices = [
  {
    idx: '01 / METALS',
    title: 'Scrap Metal',
    description: 'Ferrous and non-ferrous metal purchased at our Barrie yard.',
    cta: 'Explore Metals ↗',
    href: '/#what-we-buy',
    variant: 'light' as const,
  },
  {
    idx: '02 / VEHICLES',
    title: 'Vehicle Recycling',
    description: 'Unwanted, damaged, non-running and end-of-life vehicles.',
    cta: 'Sell a Vehicle ↗',
    href: '/#what-we-buy',
    variant: 'dark' as const,
  },
  {
    idx: '03 / COMMERCIAL',
    title: 'Commercial Scrap',
    description: 'Recurring material from contractors, dealers, businesses and suppliers.',
    cta: 'Commercial Services ↗',
    href: '/services',
    variant: 'light' as const,
  },
  {
    idx: '04 / LOGISTICS',
    title: 'Bins & Pickup',
    description: 'Container and collection options for qualifying commercial material.',
    cta: 'Request Service ↗',
    href: '/contact',
    variant: 'green' as const,
  },
];

export const aboutSection = {
  eyebrow: 'About A&A Autowreckers & Metals',
  headingLines: ['Built on scrap.', 'Backed by decades.'],
  paragraphs: [
    'A&A Autowreckers & Metals is a Barrie recycling operation buying and processing ferrous and non-ferrous scrap, end-of-life vehicles, batteries and catalytic converters since 1993.',
    'From the scale to sorting, grading and pickup, every material stream is handled by a team that understands the yard, the equipment and what buyers and suppliers across Simcoe County need.',
  ],
  actions: [
    { label: 'Get In Touch ↗', href: '/contact', variant: 'dark' as const },
    { label: 'View Services ↗', href: '/services', variant: 'outline' as const },
  ],
  image: '/images/hero-tow-truck.webp',
  imageAlt: 'A&A Autowreckers & Metals recycling equipment in Barrie, Ontario',
  badge: {
    value: 'Since 1993',
    title: 'Built on Experience',
    description: 'Serving businesses, dealers and the public across Barrie and Simcoe County.',
  },
  stats: [
    { target: 20, suffix: '+', unit: 'Years', label: 'Industry Experience' },
    { target: 4, suffix: 'M+', unit: 'Tons', label: 'Scrap Processed Annually' },
    { target: 20, suffix: '+', unit: 'People', label: 'Skilled Team' },
    { target: 88, suffix: '%', unit: '', label: 'User Satisfaction' },
    { target: 18, suffix: '%', unit: '', label: 'Increase in Reservation Efficiency' },
  ],
};

export const customerTypes = [
  {
    idx: '01', title: 'Industrial',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    alt: 'Industrial recycling',
    description: 'Reliable recycling solutions for recurring or high-volume scrap streams.',
    features: ['Commercial pickup', 'Scrap bins', 'Recurring scheduling', 'Volume handling'],
    cta: 'Explore Commercial Solutions ↗', href: '/services',
  },
  {
    idx: '02', title: 'Dealers',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80',
    alt: 'Automotive dealer',
    description: 'Automotive businesses, dealers and recurring suppliers get a dependable recycling partner.',
    features: ['Vehicle acquisition', 'Automotive metals', 'Catalytic converters', 'Batteries'],
    cta: 'Become an A&A Partner ↗', href: '/contact',
  },
  {
    idx: '03', title: 'Public',
    image: 'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Public recycling customer',
    description: 'Bring accepted scrap directly to the Barrie yard for a straightforward recycling experience.',
    features: ['Scrap-metal drop-off', 'Vehicle recycling', 'Transparent weighing', 'Simple yard access'],
    cta: 'Visit the Barrie Yard ↗', href: '/contact',
  },
];

export const recyclingNetworkSection = {
  eyebrow: 'The bigger picture',
  heading: 'From local scrap to larger recycling networks.',
  description: 'Material is received, weighed, sorted, processed, aggregated and prepared for the next stage of recycling.',
  cta: 'Plan my scrap service ↗',
  steps: [
    { step: 1, title: 'Intake & Receiving', badge: 'At the yard', desc: 'Material arrives from suppliers, public and commercial accounts and is logged at intake.' },
    { step: 2, title: 'Weighing & Verification', badge: 'Scale process', desc: 'Net weight is confirmed through the two-weigh scale process before valuation.' },
    { step: 3, title: 'Sorting & Grading', badge: 'By material', desc: 'Ferrous, non-ferrous, automotive and specialty streams are separated and graded.' },
    { step: 4, title: 'Processing & Preparation', badge: 'Yard operations', desc: 'Material is prepared to meet mill and buyer specifications.' },
    { step: 5, title: 'Aggregation', badge: 'Volume building', desc: 'Processed material is consolidated into shippable volumes.' },
    { step: 6, title: 'Onward to Recycling Networks', badge: 'Next stage', desc: 'Aggregated material moves to larger recycling and manufacturing networks for reuse.' },
  ],
};

export const loadedWeightProcess = {
  eyebrow: 'Loaded weight to payout',
  heading: 'From loaded weight to final transaction.',
  noteBadge: 'Transparent weighing',
  note: 'Before you arrive: separate materials when practical, secure the load, and bring valid identification. Call ahead for vehicles, converters, batteries, bins or large commercial loads.',
  steps: [
    { number: '01', title: 'Drive In & Weigh', timing: 'Loaded scale weight', description: 'Enter the Barrie yard during business hours and follow staff direction to the scale. Your loaded weight is recorded before unloading.', icon: 'scale' as const },
    { number: '02', title: 'Unload & Reweigh', timing: 'Net material weight', description: 'Materials are unloaded safely, sorted by grade where required, and the vehicle returns to the scale for an empty weight.', icon: 'truck' as const },
    { number: '03', title: 'Complete the Transaction', timing: 'Clear yard settlement', description: 'Net quantity and material grade are confirmed, current market-based value is applied, and the transaction is completed.', icon: 'dollar' as const },
  ],
};

export type MaterialCategory = 'all' | 'ferrous' | 'nonferrous' | 'automotive' | 'specialty';

export const materialTabs: { label: string; value: MaterialCategory }[] = [
  { label: 'ALL', value: 'all' },
  { label: 'FERROUS', value: 'ferrous' },
  { label: 'NON-FERROUS', value: 'nonferrous' },
  { label: 'AUTOMOTIVE', value: 'automotive' },
  { label: 'SPECIALTY', value: 'specialty' },
];

export const materials = [
  { name: 'Steel', cat: 'ferrous', group: 'Ferrous', status: 'ACCEPTED' },
  { name: 'Cast Iron', cat: 'ferrous', group: 'Ferrous', status: 'ACCEPTED' },
  { name: 'Copper', cat: 'nonferrous', group: 'Non-Ferrous', status: 'ACCEPTED' },
  { name: 'Aluminum', cat: 'nonferrous', group: 'Non-Ferrous', status: 'ACCEPTED' },
  { name: 'Brass', cat: 'nonferrous', group: 'Non-Ferrous', status: 'ACCEPTED' },
  { name: 'Stainless Steel', cat: 'nonferrous', group: 'Non-Ferrous', status: 'ACCEPTED' },
  { name: 'Electric Motors', cat: 'specialty', group: 'Specialty', status: 'ACCEPTED' },
  { name: 'Insulated Wire', cat: 'nonferrous', group: 'Non-Ferrous', status: 'ACCEPTED' },
  { name: 'Radiators', cat: 'nonferrous', group: 'Non-Ferrous', status: 'ACCEPTED' },
  { name: 'Compressors', cat: 'specialty', group: 'Specialty', status: 'ACCEPTED' },
  { name: 'Catalytic Converters', cat: 'automotive specialty', group: 'Automotive', status: 'CONTACT US' },
  { name: 'Batteries', cat: 'automotive specialty', group: 'Automotive / Industrial', status: 'CONTACT US' },
  { name: 'Vehicles', cat: 'automotive', group: 'End-of-Life', status: 'ACCEPTED' },
];

export const careersJobs = [
  { title: 'Yard Operations', description: 'Scale, sorting, equipment and general yard roles.' },
  { title: 'Transportation', description: 'Commercial driving, towing and pickup teams.' },
  { title: 'Automotive', description: 'Vehicle processing and recycling support.' },
  { title: 'Customer & Commercial', description: 'Yard support, administration and commercial relationships.' },
];

export const loopNodes = [
  { cls: 'n1', label: 'OLD VEHICLE' },
  { cls: 'n2', label: 'SCRAP' },
  { cls: 'n3', label: 'SORTING' },
  { cls: 'n4', label: 'PROCESSING' },
  { cls: 'n5', label: 'RAW METAL' },
  { cls: 'n6', label: 'NEW PRODUCT' },
];

export const faqItems = [
  { q: 'What metals does A&A buy?', a: 'A&A purchases a range of ferrous and non-ferrous scrap materials. Contact the yard for confirmation on specific material grades.' },
  { q: 'Do you buy scrap from the public?', a: 'Yes. Members of the public can bring accepted scrap metal to the Barrie yard.' },
  { q: 'How is scrap weighed?', a: 'A&A uses a scale-based process to determine material quantity and valuation.' },
  { q: 'Do you provide commercial pickup?', a: 'Commercial and industrial pickup is available subject to material type, quantity and location.' },
  { q: 'Do you buy spare parts or tires?', a: 'No. A&A does not buy spare parts or tires. The business focuses on scrap metal and qualifying end-of-life vehicles for recycling.' },
];

export const footerServiceLinks = [
  { label: 'Public Scrap Drop-Off', href: '/services' },
  { label: 'Commercial Scrap Pickup', href: '/services' },
  { label: 'Industrial Scrap Pickup', href: '/services' },
  { label: 'Scrap-Metal Bins', href: '/services' },
  { label: 'Vehicle Pickup', href: '/services' },
];

export const footerPageLinks = [
  { label: 'Pricing', href: '/pricing' },
  { label: 'What We Buy', href: '/#what-we-buy' },
  { label: 'Services', href: '/services' },
  { label: 'Careers', href: '/about#careers' },
  { label: 'About A&A', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const footerBadges = [
  { icon: 'recycle' as const, label: 'Metal first' },
  { icon: 'check' as const, label: 'Physical yard' },
];

export const footerBottom = {
  lines: [
    '© 2026 A&A Autowreckers & Metals',
    'Scrap metal · Commercial service · Vehicle recycling',
    'Barrie & Simcoe County',
  ],
};

export const serviceAreasSection = {
  eyebrow: 'Where we serve',
  heading: 'Select a municipality on the Simcoe map.',
  description: 'Click a real municipal boundary to see local coverage, postal information and the A&A route serving your material.',
  loadingLabel: 'Drawing municipal borders…', statusLabel: 'Service active',
  coverageNote: 'Pickup or bin by arrangement', hoursNote: 'Mon–Fri 8–5 · Sat 8–1',
  noteTitle: 'Barrie yard + arranged service',
  note: 'Drop off at 456 Tiffin Street or ask about pickup and bins for qualifying material and locations.',
  cta: 'Request service ↗',
};

export interface ServiceArea {
  name: string; sourceName: string; region: string; postals: string; nearby: string;
  labelLines?: string[]; smallLabel?: boolean;
}

export const serviceAreas: ServiceArea[] = [
  { name: 'Barrie', sourceName: 'CITY OF BARRIE', region: 'Barrie Yard', postals: 'L4M · L4N', nearby: '456 Tiffin Street · Public drop-off, commercial accounts and vehicle intake.' },
  { name: 'Innisfil', sourceName: 'TOWN OF INNISFIL', region: 'South Simcoe', postals: 'L9S', nearby: 'Alcona, Stroud, Cookstown and surrounding Innisfil communities.' },
  { name: 'Essa', sourceName: 'TOWNSHIP OF ESSA', region: 'Simcoe County', postals: 'L0M', nearby: 'Angus, Thornton, Baxter and the Township of Essa.', smallLabel: true },
  { name: 'Springwater', sourceName: 'TOWNSHIP OF SPRINGWATER', region: 'Central Simcoe', postals: 'L0L · L4M', nearby: 'Midhurst, Minesing, Elmvale and Springwater Township.', smallLabel: true },
  { name: 'Orillia', sourceName: 'CITY OF ORILLIA', region: 'North Simcoe', postals: 'L3V', nearby: 'Orillia and communities around the north shore of Lake Simcoe.' },
  { name: 'Oro-Medonte', sourceName: 'TOWNSHIP OF ORO-MEDONTE', region: 'Central Simcoe', postals: 'L0L · L3V', nearby: 'Oro-Medonte communities between Barrie and Orillia.', smallLabel: true },
  { name: 'Bradford West Gwillimbury', sourceName: 'TOWN OF BRADFORD WEST GWILLIMBURY', region: 'South Simcoe', labelLines: ['Bradford West', 'Gwillimbury'], postals: 'L3Z', nearby: 'Bradford and Bradford West Gwillimbury.', smallLabel: true },
  { name: 'New Tecumseth', sourceName: 'TOWN OF NEW TECUMSETH', region: 'South Simcoe', labelLines: ['New', 'Tecumseth'], postals: 'L9R', nearby: 'Alliston, Beeton, Tottenham and New Tecumseth.', smallLabel: true },
  { name: 'Wasaga Beach', sourceName: 'TOWN OF WASAGA BEACH', region: 'West Simcoe', labelLines: ['Wasaga', 'Beach'], postals: 'L9Z', nearby: 'Wasaga Beach and surrounding west Simcoe communities.', smallLabel: true },
  { name: 'Collingwood', sourceName: 'TOWN OF COLLINGWOOD', region: 'Georgian Bay', postals: 'L9Y', nearby: 'Collingwood and nearby Georgian Bay commercial routes.', smallLabel: true },
  { name: 'Midland', sourceName: 'TOWN OF MIDLAND', region: 'North Simcoe', postals: 'L4R', nearby: 'Midland, Penetanguishene and nearby North Simcoe routes.' },
  { name: 'Penetanguishene', sourceName: 'TOWN OF PENETANGUISHENE', region: 'North Simcoe', postals: 'L9M', nearby: 'Penetanguishene and surrounding North Simcoe routes.', smallLabel: true },
  { name: 'Tiny', sourceName: 'TOWNSHIP OF TINY', region: 'North Simcoe', postals: 'L0L · L9M', nearby: 'Tiny Township and Georgian Bay shoreline communities.', smallLabel: true },
  { name: 'Tay', sourceName: 'TOWNSHIP OF TAY', region: 'North Simcoe', postals: 'L0K', nearby: 'Tay Township, Port McNicoll, Victoria Harbour and Waubaushene.', smallLabel: true },
  { name: 'Severn', sourceName: 'TOWNSHIP OF SEVERN', region: 'North Simcoe', postals: 'L0K · L3V', nearby: 'Severn Township and communities north of Orillia.', smallLabel: true },
  { name: 'Ramara', sourceName: 'TOWNSHIP OF RAMARA', region: 'East Simcoe', postals: 'L0K', nearby: 'Ramara Township and communities east of Lake Simcoe.', smallLabel: true },
  { name: 'Clearview', sourceName: 'TOWNSHIP OF CLEARVIEW', region: 'West Simcoe', postals: 'L0M', nearby: 'Clearview Township, Stayner and Creemore.', smallLabel: true },
  { name: 'Adjala-Tosorontio', sourceName: 'TOWNSHIP OF ADJALA-TOSORONTIO', region: 'South Simcoe', labelLines: ['Adjala-', 'Tosorontio'], postals: 'L0G · L9R', nearby: 'Adjala-Tosorontio and surrounding rural suppliers.', smallLabel: true },
];

export interface BlogPost {
  id: string; title: string; excerpt: string; category: string; readTime: string; date: string; image: string; slug: string;
}

export const blogPosts: BlogPost[] = [
  { id: 'post-1', title: 'Understanding Ferrous and Non-Ferrous Scrap', excerpt: 'Learn how common steel, cast iron, copper, aluminum, brass and stainless grades move through a professional recycling yard.', category: 'Materials', readTime: '4 min read', date: 'Updated Aug 2026', image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=80', slug: 'ferrous-vs-non-ferrous' },
  { id: 'post-2', title: 'How the Drive-Through Scale Process Works', excerpt: 'A clear look at loaded weight, unloading, reweighing and how net material quantity is determined.', category: 'Yard Process', readTime: '3 min read', date: 'Updated Aug 2026', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80', slug: 'scale-process' },
  { id: 'post-3', title: 'Planning a Commercial Scrap Program', excerpt: 'What contractors, shops, dealers and industrial facilities should prepare before arranging pickup or a bin.', category: 'Commercial', readTime: '5 min read', date: 'Updated Aug 2026', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80', slug: 'commercial-scrap-program' },
];
