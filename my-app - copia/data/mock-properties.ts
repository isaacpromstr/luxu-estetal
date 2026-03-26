export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  priceDisplay: string;
  type: 'House' | 'Apartment' | 'Villa' | 'Penthouse';
  category: 'Buy' | 'Rent';
  beds: number;
  baths: number;
  area: number;
  images: string[];
  badges: string[];
  isFavorite: boolean;
}

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'The Glass Pavilion',
    location: 'Beverly Hills, California',
    price: 5250000,
    priceDisplay: '$5,250,000',
    type: 'Villa',
    category: 'Buy',
    beds: 5,
    baths: 4.5,
    area: 4200,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512915922611-e3709e3d5569?auto=format&fit=crop&w=1200&q=80'
    ],
    badges: ['EXCLUSIVE'],
    isFavorite: false,
  },
  {
    id: '2',
    title: 'Azure Heights Penthouse',
    location: 'Downtown, Vancouver',
    price: 3800000,
    priceDisplay: '$3,800,000',
    type: 'Penthouse',
    category: 'Buy',
    beds: 3,
    baths: 3,
    area: 2100,
    images: [
      'https://images.unsplash.com/photo-1512918766775-256e1141932f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    badges: ['NEW ARRIVAL'],
    isFavorite: false,
  },
  {
    id: '3',
    title: 'Modern Family Home',
    location: '123 Pine St, Seattle',
    price: 850000,
    priceDisplay: '$850,000',
    type: 'House',
    category: 'Buy',
    beds: 3,
    baths: 2,
    area: 120,
    images: ['https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80'],
    badges: ['FOR SALE'],
    isFavorite: false,
  },
  {
    id: '4',
    title: 'Urban Loft',
    location: '456 Elm Ave, Portland',
    price: 3200,
    priceDisplay: '$3,200/mo',
    type: 'Apartment',
    category: 'Rent',
    beds: 1,
    baths: 1,
    area: 85,
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'],
    badges: ['FOR RENT'],
    isFavorite: false,
  },
  {
    id: '5',
    title: 'Highland Retreat',
    location: '789 Mountain Rd, Bend',
    price: 620000,
    priceDisplay: '$620,000',
    type: 'House',
    category: 'Buy',
    beds: 2,
    baths: 2,
    area: 98,
    images: ['https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80'],
    badges: ['FOR SALE'],
    isFavorite: false,
  },
  {
    id: '6',
    title: 'Sea View Penthouse',
    location: '321 Ocean Dr, Miami',
    price: 4500,
    priceDisplay: '$4,500/mo',
    type: 'Penthouse',
    category: 'Rent',
    beds: 3,
    baths: 3,
    area: 180,
    images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'],
    badges: ['FOR RENT'],
    isFavorite: false,
  },
  {
    id: '7',
    title: 'Central Studio',
    location: '555 Main St, Chicago',
    price: 550000,
    priceDisplay: '$550,000',
    type: 'Apartment',
    category: 'Buy',
    beds: 1,
    baths: 1,
    area: 50,
    images: ['https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80'],
    badges: ['FOR SALE'],
    isFavorite: false,
  },
  {
    id: '8',
    title: 'Garden Villa',
    location: '999 Oak Ln, Austin',
    price: 2800,
    priceDisplay: '$2,800/mo',
    type: 'Villa',
    category: 'Rent',
    beds: 2,
    baths: 2,
    area: 110,
    images: ['https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'],
    badges: ['FOR RENT'],
    isFavorite: false,
  },
  // Generating 17 more to reach 25
  ...Array.from({ length: 17 }).map((_, i) => {
    const type = (['House', 'Apartment', 'Villa', 'Penthouse'][(i % 4)]) as Property['type'];
    const imageMap: Record<Property['type'], string> = {
      'House': 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80',
      'Apartment': 'https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1200&q=80',
      'Villa': 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'Penthouse': 'https://images.unsplash.com/photo-1567496898905-af4139885770?auto=format&fit=crop&w=1200&q=80'
    };

    return {
      id: `${i + 9}`,
      title: `Property ${i + 9}`,
      location: `Location ${i + 9}`,
      price: 100000 + i * 50000,
      priceDisplay: `$${(100000 + i * 50000).toLocaleString()}`,
      type,
      category: (i % 2 === 0 ? 'Buy' : 'Rent') as Property['category'],
      beds: (i % 5) + 1,
      baths: (i % 3) + 1,
      area: 50 + i * 20,
      images: [imageMap[type]],
      badges: [],
      isFavorite: false,
    };
  })
];

