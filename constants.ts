import { CategoryType, Listing, Job } from './types';

export const APP_NAME = "ETHIO🛍";

export const CATEGORIES = [
  { id: '1', name: 'All', icon: 'LayoutGrid' },
  { id: '2', name: 'Electronics', icon: 'Smartphone' },
  { id: '3', name: 'Fashion', icon: 'Shirt' },
  { id: '4', name: 'Home', icon: 'Home' },
  { id: '5', name: 'Cars', icon: 'Car' },
  { id: '6', name: 'Jobs', icon: 'Briefcase' },
];

export const FEATURED_LISTINGS: Listing[] = [
  {
    id: '1',
    title: 'Toyota Yaris 2022',
    price: 2500000,
    currency: 'ETB',
    location: 'Bole, Addis Ababa',
    image: 'https://picsum.photos/800/600?random=1',
    category: CategoryType.CARS,
    description: 'Excellent condition, low mileage, first owner.',
    isFeatured: true,
    seller: { name: 'Abebe Kebede', rating: 4.8, verified: true },
    specs: { 'Mileage': '15,000 km', 'Transmission': 'Automatic' }
  },
  {
    id: '2',
    title: 'Luxury Apartment',
    price: 15000000,
    currency: 'ETB',
    location: 'Sarbet, Addis Ababa',
    image: 'https://picsum.photos/800/600?random=2',
    category: CategoryType.PROPERTIES,
    description: '3 Bedroom, 2 Bathroom, fully furnished with city view.',
    isFeatured: true,
    seller: { name: 'Ethio Real Estate', rating: 4.9, verified: true },
    specs: { 'Area': '150 sqm', 'Bedrooms': '3' }
  },
  {
    id: '3',
    title: 'MacBook Pro M2',
    price: 180000,
    currency: 'ETB',
    location: 'Piassa, Addis Ababa',
    image: 'https://picsum.photos/800/600?random=3',
    category: CategoryType.ITEMS,
    description: 'Brand new sealed in box.',
    seller: { name: 'Tech Hub', rating: 4.5, verified: false }
  },
  {
    id: '4',
    title: 'Traditional Coffee Set',
    price: 3500,
    currency: 'ETB',
    location: 'Bahir Dar',
    image: 'https://picsum.photos/800/600?random=4',
    category: CategoryType.ITEMS,
    description: 'Handmade clay jebena and cini cups.',
    seller: { name: 'Cultural Crafts', rating: 5.0, verified: true }
  }
];

export const JOB_LISTINGS: Job[] = [
  {
    id: '101',
    title: 'Senior Flutter Developer',
    company: 'Ride Ethiopia',
    logo: 'https://picsum.photos/100/100?random=10',
    location: 'Addis Ababa',
    salaryRange: '30k - 50k ETB',
    type: 'Full-time',
    postedAt: '2 days ago'
  },
  {
    id: '102',
    title: 'Marketing Manager',
    company: 'Habesha Breweries',
    logo: 'https://picsum.photos/100/100?random=11',
    location: 'Addis Ababa',
    salaryRange: '25k - 40k ETB',
    type: 'Full-time',
    postedAt: '1 week ago'
  }
];