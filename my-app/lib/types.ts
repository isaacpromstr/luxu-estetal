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
  zipCode: string;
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
  location: Location;
  stats: {
    sqm: number;
    bedrooms: number;
    bathrooms: number;
    garage: number;
  };
  images: string[];
  agent: Agent;
  amenities: Amenity[];
  type: 'sale' | 'rent';
  isPremium?: boolean;
  isNew?: boolean;
  createdAt: string;
}
