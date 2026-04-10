import { Property, Agent, Amenity } from '@/lib/types';

const defaultAgent: Agent = {
  id: 'agent1',
  name: 'Sarah Jenkins',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4TxUmdQRb2VMjuaNxLEwLorv_dgHzoET2_wL5toSvew6nhtziaR3DX-U69DBN7J74yO6oKokpw8tqEFutJf13MeXghCy7FwZuAxnoJel6FYcKeCRUVinpZtrNnkZvXd-MY5_2MAtRD7JP5BieHixfCaeAPW04jm-y-nvF3HIrwcZ_HRDk_MrNP5WiPV3u9zNrEgM-SQoWGh4xLVSV444aZAbVl03mjjsW5WBpIeodCyqJxprTDp6Q157D06VxcdUSCf-l9UKQT-w',
  rating: 4.9,
  isTopRated: true,
};

const defaultAmenities: Amenity[] = [
  { id: '1', name: 'Smart Home System', icon: 'check_circle' },
  { id: '2', name: 'Swimming Pool', icon: 'check_circle' },
  { id: '3', name: 'Central Heating & Cooling', icon: 'check_circle' },
  { id: '4', name: 'Electric Vehicle Charging', icon: 'check_circle' },
  { id: '5', name: 'Private Gym', icon: 'check_circle' },
  { id: '6', name: 'Wine Cellar', icon: 'check_circle' },
];

export const mockProperties: Property[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    title: 'Modern Luxury Home in Palo Alto',
    description: 'Experience modern luxury in this architecturally stunning home located in the heart of Palo Alto. Designed with an emphasis on indoor-outdoor living, the residence features floor-to-ceiling glass walls that flood the interiors with natural light. The open-concept kitchen is equipped with top-of-the-line appliances and custom cabinetry, perfect for culinary enthusiasts. Retreat to the primary suite, a sanctuary of relaxation with a spa-inspired bath and private balcony.',
    location: {
      address: '1234 Serenity Lane',
      city: 'Palo Alto',
      state: 'CA',
      zipCode: '94301',
      coordinates: {
        lat: 37.4419,
        lng: -122.143
      }
    },
    price: 1250000,
    priceDisplay: '$1,250,000',
    propertyType: 'Villa',
    type: 'sale',
    category: 'Buy',
    beds: 4,
    baths: 3,
    area: 240,
    stats: {
      sqm: 240,
      bedrooms: 4,
      bathrooms: 3,
      garage: 2,
    },
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBjNDU9iE4zwPuWeg-CjIrLI-87GF24_LgOggcXT0vmUYfMx2q1dJAheiqWqVN-39uiwyLKEfP18FsG1vtUyAPX902OhGEfM4clcQiDsJW7MBbc_BoMtZXtqIeFKIfkHnkIPwmFbQg8Eaan6ULV99T8AUVUuKsro0HoTMrIaxw5pp1uSuQlF8X5Dait4US1W4vmyZnVioXbFnCoaOOZ0LPorb0rVGAIQd9reWcpqq27C0oO4ltnsCTHIcjIm0xp-2qVbRJSIZzWPv0',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCvpJBMaiXUL25hHYwLa_0R6dPhLLM1EuhEt-AVtOy8qSnEi9IcA_RzD5s5ThawY3XG2qw8h4kPqvfP18EY1E5vgA8fs6v7RefCMJ1gY8Gt4uyXGJ85-lcIvL18v8Nlc-U-VOwn1h54yjjg4-KXHt1N5DfuTkQUBdldSELRZeJ6zuZ087NCJ7dDIDaXKJpPgulmd6JC6zD1-Kq00Sb4VXIhVR3IQ1Hd8S6xZkd17QvMHSNqbtKG849PRqHZX3nKLHEWYWWPvbL5_Gs',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAbloTFAmeq6ugmfkwyqn3NMGn11PMk4FU0EIHRHvfYB8nw_-iH5TLps5ig3zipLPoKVZZKO8fOvEVJIwp3MQ9wrS4Dzhgw6ypUDhsycDc-YsboVBbRrXxKOYl-77zNHX9E4hynYyJfVVzXn7ldtURk3Ij3pHIMwqzfDdUxyhYaIJe5dRYa0JN5RpHbPNaV33TcM-IoYW11wNUCKkivtfgC3tk7hkKa3gue7ZTjLhR1ZOE_A1MvMZ3rgBxGDg-HFASH4YP6jI3rwMM',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDRCEooMTK0GZV_7SdAorgeIN1pNz3R9YsLv-2pv39FOje7BUWCWPnKOSA1f6rlYcw7IoJ8NxUp4OU-MAk5_ucnykEtps56-kR6DtQ9JgLlCNyiuazO87fy-xCtXVNROT9kquBZ2JUvUtNGRwWiBaK1DnXOHSxp3ELHbLK8MNS-Ht3Gw8dXgNbya4bZiHZ7C-YnCJfwPjX25zrrQypfbiJsS8jjxFq3--uC264Zbhxp8XCsqDid3BIaJ8RdNMRze6lVvpg49N7Z0tI',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBk_c2n3UBtDQJ-NNLPp9wHCUtPuJTKQi4jnndp2ZNKTRfxtmV85MELPvVecn7Ef74j23fC3l08ZwEbHr70k5C1eHlVG8Pj-K0GWve-DoShWQNa5VGFhBad_Vtlxlu_u22wpBT3475EVHpmhcfwY2FekfCxqUrc_fGSBlHLcKIZ8XsNyHpAPUqUD2n10H86tm9E1nexgYeFUXpLsgB-FRTtya2tTZZ8kTJ-i0Mv6kWLi-LJgvYuYsN2lB0jZi0Q7xxJe6O1M-vA9eg'
    ],
    agent: defaultAgent,
    amenities: defaultAmenities,
    badges: ['PREMIUM', 'NEW'],
    isPremium: true,
    isNew: true,
    isFavorite: false,
    createdAt: new Date().toISOString(),
    schools: 9,
    transitScore: 85,
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    title: 'Azure Heights Penthouse',
    description: 'A stunning penthouse with panoramic views of the city skyline. This residence offers the ultimate in urban living with high ceilings, floor-to-ceiling windows, and a private terrace overlooking the city.',
    location: {
      address: '789 Skyview Terrace',
      city: 'Vancouver',
      state: 'BC',
      zipCode: 'V6B 1A1',
      coordinates: {
        lat: 49.2827,
        lng: -123.1207
      }
    },
    price: 3800000,
    priceDisplay: '$3,800,000',
    propertyType: 'Penthouse',
    type: 'sale',
    category: 'Buy',
    beds: 3,
    baths: 3,
    area: 2100,
    stats: {
      sqm: 195,
      bedrooms: 3,
      bathrooms: 3,
      garage: 3,
    },
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    ],
    agent: defaultAgent,
    amenities: defaultAmenities,
    badges: ['NEW ARRIVAL'],
    isFavorite: false,
    createdAt: new Date().toISOString(),
    schools: 9,
    transitScore: 85,
  },
  ...Array.from({ length: 6 }).map((_, i) => {
    const propertyType = (['House', 'Apartment', 'Villa', 'Penthouse'][(i % 4)]) as any;
    const category = (i % 2 === 0 ? 'Buy' : 'Rent') as 'Buy' | 'Rent';
    const id = `550e8400-e29b-41d4-a716-44665544000${i + 3}`;

    return {
      id,
      title: `Property ${i + 3}`,
      description: `Detailed description for property ${id}. This beautiful ${propertyType.toLowerCase()} offers great value and modern features in a desirable neighborhood.`,
      location: {
        address: `${100 + i * 5} Maple Avenue`,
        city: 'Metropolis',
        state: 'NY',
        zipCode: '10001'
      },
      price: 100000 + i * 50000,
      priceDisplay: `$${(100000 + i * 50000).toLocaleString()}`,
      propertyType,
      type: (category === 'Buy' ? 'sale' : 'rent') as 'sale' | 'rent',
      category,
      beds: (i % 5) + 1,
      baths: (i % 3) + 1,
      area: 50 + i * 20,
      stats: {
        sqm: 50 + i * 20,
        bedrooms: (i % 5) + 1,
        bathrooms: (i % 3) + 1,
        garage: (i % 2) + 1,
      },
      images: ['https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80'],
      agent: defaultAgent,
      amenities: defaultAmenities,
      badges: [],
      isFavorite: false,
      createdAt: new Date().toISOString(),
    };
  })
];
