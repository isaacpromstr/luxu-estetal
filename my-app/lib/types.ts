export type UserRole = 'admin' | 'agent' | 'broker' | 'repairman' | 'viewer';
export type UserStatus = 'active' | 'suspended';

export interface UserProfile {
  id: string;
  updatedAt?: string;
  fullName: string;
  avatarUrl: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  totalSales: number;
  propertiesSold: number;
  isConnected?: boolean;
}

export interface Agent {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  isTopRated: boolean;
}

export interface Location {
  address: string;
  city: string;
  state: string;
  zipCode?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Amenity {
  id: string;
  name: string;
  icon?: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  priceDisplay: string;
  location: Location | string;
  propertyType: 'House' | 'Apartment' | 'Villa' | 'Penthouse'; // Rename to avoid conflict
  type: 'sale' | 'rent'; // sale/rent
  beds: number;
  baths: number;
  area: number;
  stats?: {
    sqm: number;
    bedrooms: number;
    bathrooms: number;
    garage: number;
  };
  images: string[];
  agent: Agent;
  amenities: Amenity[];
  category: 'Buy' | 'Rent';
  badges: string[];
  isPremium?: boolean;
  isNew?: boolean;
  isFavorite?: boolean;
  createdAt: string;
  ownerId?: string;
  schools?: number; // min rating
  transitScore?: number; // min score
}

export type ViewingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';

export interface Viewing {
  id: string;
  propertyId: string;
  userId: string;
  scheduledDate: string;
  scheduledTime: string;
  message?: string;
  status: ViewingStatus;
  createdAt: string;
  updatedAt: string;
  property?: Property; // Optional populated property data
}
