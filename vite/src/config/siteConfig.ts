import type { ServiceAreaRegion, ReviewItem, FaqItem, BlogPost, VehicleCategory } from '../types';

export const siteConfig = {
  brandName: 'A&A Autowreckers & Metals',
  legalName: 'A&A Autowreckers & Metals',
  tagline: 'Barrie’s Scrap Metal Recycling Yard',
  subheading: 'Scrap metal purchasing, commercial pickup, bins and qualifying end-of-life vehicle recycling from a physical yard in Barrie.',

  contact: {
    phoneFormatted: '705-333-3355',
    phoneRaw: '17053333355',
    phoneDisplay: '(705) 333-3355',
    email: 'info@barrieautowreckers.ca',
    serviceAreaSummary: 'Barrie & Simcoe County',
    hours: 'Mon–Fri: 8 AM–5 PM · Sat: 8 AM–1 PM · Sun: Closed',
    dispatchTime: 'Pickup available for qualifying materials, vehicles and locations',
    licensedLocation: '456 Tiffin Street, Barrie, Ontario L4N 9W8',
  },

  trustPillars: [
    { title: 'Physical Barrie Yard', desc: 'Drive-in scrap-metal receiving and a clear commercial scale process.' },
    { title: 'Market-Based Valuation', desc: 'Material is valued by grade, condition, net weight and current markets.' },
    { title: 'Commercial Relationships', desc: 'Pickup, bins and recurring programs for qualifying suppliers.' },
    { title: 'Vehicle Recycling', desc: 'Qualifying end-of-life vehicles purchased for responsible processing.' },
    { title: 'Established 1993', desc: 'Serving Barrie and Simcoe County for more than three decades.' },
  ],

  stats: [
    { label: 'Established', value: '1993', note: 'Barrie recycling operation' },
    { label: 'Bin sizes', value: '14–40 ft', note: 'Qualifying scrap and waste programs' },
    { label: 'Scale process', value: '2 weighs', note: 'Loaded weight minus empty weight' },
    { label: 'Core focus', value: 'Metal', note: 'Ferrous and non-ferrous purchasing' },
  ],

  serviceRegions: [
    {
      regionName: 'Barrie & immediate area',
      description: 'Yard access and highest-priority service around the physical Barrie operation',
      cities: [
        { name: 'Barrie', slug: 'barrie', isPrimary: true, postalPrefixes: ['L4M', 'L4N'] },
        { name: 'Innisfil', slug: 'innisfil', isPrimary: true, postalPrefixes: ['L9S'] },
        { name: 'Angus / Essa', slug: 'angus-essa', isPrimary: true, postalPrefixes: ['L0M'] },
        { name: 'Midhurst / Springwater', slug: 'midhurst-springwater', isPrimary: true, postalPrefixes: ['L0L'] },
      ],
    },
    {
      regionName: 'Simcoe County',
      description: 'Priority commercial, public and vehicle-recycling service communities',
      cities: [
        { name: 'Orillia', slug: 'orillia', isPrimary: true, postalPrefixes: ['L3V'] },
        { name: 'Bradford', slug: 'bradford', isPrimary: true, postalPrefixes: ['L3Z'] },
        { name: 'Alliston / New Tecumseth', slug: 'alliston-new-tecumseth', isPrimary: true, postalPrefixes: ['L9R'] },
        { name: 'Wasaga Beach', slug: 'wasaga-beach', isPrimary: true, postalPrefixes: ['L9Z'] },
        { name: 'Collingwood', slug: 'collingwood', isPrimary: true, postalPrefixes: ['L9Y'] },
        { name: 'Midland', slug: 'midland', isPrimary: true, postalPrefixes: ['L4R'] },
      ],
    },
    {
      regionName: 'South toward the GTA',
      description: 'Commercial expansion corridor available by arrangement',
      cities: [
        { name: 'Newmarket', slug: 'newmarket', isPrimary: true, postalPrefixes: ['L3X', 'L3Y'] },
        { name: 'Vaughan', slug: 'vaughan', postalPrefixes: ['L4H', 'L4K', 'L4L'] },
        { name: 'Richmond Hill', slug: 'richmond-hill', postalPrefixes: ['L4B', 'L4C', 'L4E'] },
        { name: 'Toronto', slug: 'toronto', postalPrefixes: ['M'] },
      ],
    },
  ] as ServiceAreaRegion[],

  vehicleCategories: [
    {
      id: 'ferrous-metals', title: 'Ferrous Metals', subtitle: 'The primary material stream',
      description: 'Steel, structural steel, plate, sheet metal, heavy melt, cast iron, auto cast and white goods purchased by grade and net weight.',
      typicalWeight: 'Per ton / net scale weight', typicalCondition: 'Sorted grade and preparation',
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=85',
      bulletPoints: ["P&S 4' · $350/metric tonne", '#1 Heavy Melt · $300/metric tonne', 'Shred · $220/metric tonne'],
    },
    {
      id: 'non-ferrous-metals', title: 'Non-Ferrous Metals', subtitle: 'Higher-value separated materials',
      description: 'Copper, copper wire, insulated wire, aluminum, brass, bronze, stainless steel, lead, zinc and qualifying radiators.',
      typicalWeight: 'By grade and net weight', typicalCondition: 'Clean or mixed material',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85',
      bulletPoints: ['Copper and insulated wire', 'Aluminum and stainless steel', 'Brass, bronze, lead and zinc'],
    },
    {
      id: 'catalytic-converters', title: 'Catalytic Converters', subtitle: 'Supporting automotive stream',
      description: 'Qualifying catalytic converters are purchased with traceable origin and valued according to unit, condition and current precious-metal markets.',
      typicalWeight: 'Unit-specific valuation', typicalCondition: 'Qualifying, traceable units',
      image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1200&q=85',
      bulletPoints: ['Condition-based valuation', 'Market-sensitive pricing', 'Commercial supplier inquiries welcome'],
    },
    {
      id: 'batteries-motors', title: 'Batteries, Motors & Compressors', subtitle: 'Supporting recyclable materials',
      description: 'Qualifying automotive and industrial batteries, electric motors and compressors support the yard’s broader material intake.',
      typicalWeight: 'By unit, grade or weight', typicalCondition: 'Qualifying material',
      image: 'https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=1200&q=85',
      bulletPoints: ['Automotive and truck batteries', 'Industrial batteries', 'Electric motors and compressors'],
    },
    {
      id: 'end-of-life-vehicles', title: 'End-of-Life Vehicles', subtitle: 'Vehicle recycling, not parts retail',
      description: 'Complete and incomplete qualifying vehicles are purchased for responsible depollution, metal recovery and recycling.',
      typicalWeight: 'Complete or incomplete vehicle', typicalCondition: 'Any qualifying end-of-life state',
      image: '/images/hero-tow-truck.webp',
      bulletPoints: ['Vehicle pickup by arrangement', 'Ownership details required', 'Metal recovery and responsible processing'],
    },
  ] as VehicleCategory[],

  valueFactors: [
    { title: 'Material Grade', impact: 'Primary factor', description: 'Ferrous and non-ferrous grades have different market values and processing requirements.', icon: 'Scale' },
    { title: 'Net Scale Weight', impact: 'Measured quantity', description: 'Loaded weight minus empty vehicle weight determines the delivered material quantity.', icon: 'Flame' },
    { title: 'Current Market', impact: 'Dynamic pricing', description: 'Metal markets move regularly, so published and quoted rates can change.', icon: 'Car' },
    { title: 'Condition & Contamination', impact: 'Quality factor', description: 'Clean, separated material may be valued differently from mixed or contaminated loads.', icon: 'CheckCircle2' },
    { title: 'Preparation & Size', impact: 'Processing factor', description: 'Oversized, torching and prepared material categories can carry different rates.', icon: 'TrendingUp' },
    { title: 'Volume & Relationship', impact: 'Commercial factor', description: 'Recurring, predictable material streams can support tailored pickup, bins and account service.', icon: 'MapPin' },
  ],

  recyclingSteps: [
    { step: '1', title: 'Received', desc: 'Material arrives through public drop-off, commercial pickup, bins or a qualifying vehicle arrangement.', badge: 'Controlled intake' },
    { step: '2', title: 'Weighed', desc: 'The loaded vehicle is weighed, unloaded and reweighed to establish the net material quantity.', badge: 'Transparent scale process' },
    { step: '3', title: 'Sorted', desc: 'Ferrous, non-ferrous and supporting streams are separated by material type and grade.', badge: 'Material identification' },
    { step: '4', title: 'Processed', desc: 'Material is prepared for efficient handling, safe transport and downstream recycling.', badge: 'Professional processing' },
    { step: '5', title: 'Aggregated & sold', desc: 'Processed material is combined into larger volumes and sold into established recycling networks.', badge: 'Larger recycling network' },
  ],

  reviews: [
    { id: 'path-1', author: 'Industrial', location: 'Manufacturers & facilities', vehicle: 'Volume programs', rating: 5, date: 'Customer path', text: 'Reliable pickup, bin service, recurring schedules and capacity for high-volume metal.', verified: true },
    { id: 'path-2', author: 'Dealers & Automotive', location: 'Dealers, shops & fleets', vehicle: 'Recurring accounts', rating: 5, date: 'Customer path', text: 'Vehicle acquisition, automotive scrap, batteries, converters and pickup arrangements.', verified: true },
    { id: 'path-3', author: 'Public', location: 'Homeowners & individuals', vehicle: 'Direct yard access', rating: 5, date: 'Customer path', text: 'Clear accepted-material information, transparent weighing and straightforward payment.', verified: true },
    { id: 'path-4', author: 'Collectors & Contractors', location: 'Independent suppliers', vehicle: 'Priority relationships', rating: 5, date: 'Customer path', text: 'Fast unloading, market-based valuation and dependable handling for recurring loads.', verified: true },
  ] as ReviewItem[],

  faqs: [
    { id: 'faq-1', category: 'pricing', question: 'How is scrap-metal pricing calculated?', answer: 'Pricing is based on material grade, condition, net weight and current market prices. Rates can move daily, so contact A&A or check the current ferrous pricing before delivery.' },
    { id: 'faq-2', category: 'process', question: 'How does the drive-through scale process work?', answer: 'Drive onto the scale loaded, proceed to the directed unloading area, then return to the scale. Loaded weight minus empty weight determines the quantity delivered.' },
    { id: 'faq-3', category: 'process', question: 'Do I need an appointment to drop off scrap metal?', answer: 'No appointment is required for accepted scrap-metal drop-off during yard hours. Vehicle pickup and some commercial services require coordination.' },
    { id: 'faq-4', category: 'towing', question: 'Does A&A provide commercial pickup and bins?', answer: 'Yes. A&A offers qualifying commercial and industrial pickup plus 14–40 ft scrap-metal bins across Simcoe County. Availability is confirmed by location and material volume.' },
    { id: 'faq-5', category: 'towing', question: 'Can A&A pick up an end-of-life vehicle?', answer: 'Pickup or towing is available for qualifying vehicles and locations. Contact the yard with ownership, vehicle condition and location details.' },
    { id: 'faq-6', category: 'pricing', question: 'What materials does A&A not buy?', answer: 'A&A does not buy spare parts, used auto parts, tires or used tires. Tire drop-off should not be treated as an active service.' },
    { id: 'faq-7', category: 'paperwork', question: 'What information is needed for a vehicle inquiry?', answer: 'Provide the vehicle year, make, model, condition, ownership status and location so the yard can confirm eligibility and pickup options.' },
    { id: 'faq-8', category: 'process', question: 'What happens to purchased material?', answer: 'Material is received, weighed, sorted, processed, aggregated and sold into larger recycling networks.' },
    { id: 'faq-9', category: 'pricing', question: 'What are A&A’s published ferrous prices?', answer: "Rates published August 14, 2026 include P&S 4' $350, oversized torching $245, #1 heavy melt $300, auto cast $320, oversized P&S $295, dealer clips $230, shred $220, white goods $190, complete cars $250 and incomplete cars $210 per metric tonne. Prices can change with the market; confirm before delivery." },
  ] as FaqItem[],

  blogPosts: [
    { id: 'post-1', title: 'Understanding Ferrous and Non-Ferrous Scrap', excerpt: 'Learn how common steel, cast iron, copper, aluminum, brass and stainless grades move through a professional recycling yard.', category: 'Materials', readTime: '4 min read', date: 'Updated Aug 2026', image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=80', slug: 'ferrous-vs-non-ferrous' },
    { id: 'post-2', title: 'How the Drive-Through Scale Process Works', excerpt: 'A clear look at loaded weight, unloading, reweighing and how net material quantity is determined.', category: 'Yard Process', readTime: '3 min read', date: 'Updated Aug 2026', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80', slug: 'scale-process' },
    { id: 'post-3', title: 'Planning a Commercial Scrap Program', excerpt: 'What contractors, shops, dealers and industrial facilities should prepare before arranging pickup or a bin.', category: 'Commercial', readTime: '5 min read', date: 'Updated Aug 2026', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80', slug: 'commercial-scrap-program' },
  ] as BlogPost[],
};
