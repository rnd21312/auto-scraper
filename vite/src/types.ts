export interface VehicleQuoteData {
  year: string;
  make: string;
  model: string;
  condition: 'running' | 'not-running' | 'accident-damaged' | 'mechanical-issue' | 'other';
  hasOwnership: boolean;
  hasCatalyticConverter: boolean;
  hasTires: boolean;
  cityOrPostal: string;
  fullName: string;
  phone: string;
  email: string;
  contactPreference: 'phone' | 'text' | 'email';
  notes?: string;
  photos?: string[];
}

export interface ServiceAreaRegion {
  regionName: string;
  description: string;
  cities: {
    name: string;
    slug: string;
    isPrimary?: boolean;
    postalPrefixes?: string[];
  }[];
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  vehicle: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'pricing' | 'process' | 'paperwork' | 'towing';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  slug: string;
}

export interface VehicleCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  typicalWeight: string;
  typicalCondition: string;
  image: string;
  bulletPoints: string[];
}
