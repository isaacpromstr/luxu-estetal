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
}
