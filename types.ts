export enum CategoryType {
  ITEMS = 'Items',
  CARS = 'Cars',
  PROPERTIES = 'Properties',
  JOBS = 'Jobs',
  SERVICES = 'Services'
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  image: string;
  category: CategoryType;
  description: string;
  isFeatured?: boolean;
  seller: {
    name: string;
    rating: number;
    verified: boolean;
  };
  specs?: Record<string, string>;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: string;
  salaryRange: string;
  type: 'Full-time' | 'Part-time' | 'Remote';
  postedAt: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'me' | 'them';
  timestamp: Date;
}