-- Seed properties table with 8 featured listings
INSERT INTO public.properties (
    id, title, slug, description, price, type, status, address, city, state, 
    latitude, longitude, beds, baths, sqft, images, amenities, featured
)
VALUES 
(
    '550e8400-e29b-41d4-a716-446655440001',
    'Modern Luxury Home in Palo Alto', 
    'modern-luxury-home-palo-alto',
    'Experience modern luxury in this architecturally stunning home located in the heart of Palo Alto. Designed with an emphasis on indoor-outdoor living, the residence features floor-to-ceiling glass walls that flood the interiors with natural light.',
    1250000, 'Villa', 'FOR SALE', '1234 Serenity Lane', 'Palo Alto', 'CA',
    37.4419, -122.143, 4, 3, 240, 
    ARRAY[
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBjNDU9iE4zwPuWeg-CjIrLI-87GF24_LgOggcXT0vmUYfMx2q1dJAheiqWqVN-39uiwyLKEfP18FsG1vtUyAPX902OhGEfM4clcQiDsJW7MBbc_BoMtZXtqIeFKIfkHnkIPwmFbQg8Eaan6ULV99T8AUVUuKsro0HoTMrIaxw5pp1uSuQlF8X5Dait4US1W4vmyZnVioXbFnCoaOOZ0LPorb0rVGAIQd9reWcpqq27C0oO4ltnsCTHIcjIm0xp-2qVbRJSIZzWPv0',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCvpJBMaiXUL25hHYwLa_0R6dPhLLM1EuhEt-AVtOy8qSnEi9IcA_RzD5s5ThawY3XG2qw8h4kPqvfP18EY1E5vgA8fs6v7RefCMJ1gY8Gt4uyXGJ85-lcIvL18v8Nlc-U-VOwn1h54yjjg4-KXHt1N5DfuTkQUBdldSELRZeJ6zuZ087NCJ7dDIDaXKJpPgulmd6JC6zD1-Kq00Sb4VXIhVR3IQ1Hd8S6xZkd17QvMHSNqbtKG849PRqHZX3nKLHEWYWWPvbL5_Gs',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAbloTFAmeq6ugmfkwyqn3NMGn11PMk4FU0EIHRHvfYB8nw_-iH5TLps5ig3zipLPoKVZZKO8fOvEVJIwp3MQ9wrS4Dzhgw6ypUDhsycDc-YsboVBbRrXxKOYl-77zNHX9E4hynYyJfVVzXn7ldtURk3Ij3pHIMwqzfDdUxyhYaIJe5dRYa0JN5RpHbPNaV33TcM-IoYW11wNUCKkivtfgC3tk7hkKa3gue7ZTjLhR1ZOE_A1MvMZ3rgBxGDg-HFASH4YP6jI3rwMM',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDRCEooMTK0GZV_7SdAorgeIN1pNz3R9YsLv-2pv39FOje7BUWCWPnKOSA1f6rlYcw7IoJ8NxUp4OU-MAk5_ucnykEtps56-kR6DtQ9JgLlCNyiuazO87fy-xCtXVNROT9kquBZ2JUvUtNGRwWiBaK1DnXOHSxp3ELHbLK8MNS-Ht3Gw8dXgNbya4bZiHZ7C-YnCJfwPjX25zrrQypfbiJsS8jjxFq3--uC264Zbhxp8XCsqDid3BIaJ8RdNMRze6lVvpg49N7Z0tI',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBk_c2n3UBtDQJ-NNLPp9wHCUtPuJTKQi4jnndp2ZNKTRfxtmV85MELPvVecn7Ef74j23fC3l08ZwEbHr70k5C1eHlVG8Pj-K0GWve-DoShWQNa5VGFhBad_Vtlxlu_u22wpBT3475EVHpmhcfwY2FekfCxqUrc_fGSBlHLcKIZ8XsNyHpAPUqUD2n10H86tm9E1nexgYeFUXpLsgB-FRTtya2tTZZ8kTJ-i0Mv6kWLi-LJgvYuYsN2lB0jZi0Q7xxJe6O1M-vA9eg'
    ],
    '["Smart Home System", "Swimming Pool", "Private Gym"]'::JSONB,
    true
),
(
    '550e8400-e29b-41d4-a716-446655440002',
    'Azure Heights Penthouse', 
    'azure-heights-penthouse',
    'A stunning penthouse with panoramic views of the city skyline. This residence offers the ultimate in urban living with high ceilings, floor-to-ceiling windows, and a private terrace overlooking the city.',
    3800000, 'Penthouse', 'FOR SALE', '789 Skyview Terrace', 'Vancouver', 'BC',
    49.2827, -123.1207, 3, 3, 195, 
    ARRAY[
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
    ],
    '["Concierge", "Sky Lounge", "Infinity Pool"]'::JSONB,
    true
),
(
    '550e8400-e29b-41d4-a716-446655440003',
    'Ocean View Villa', 
    'ocean-view-villa-malibu',
    'Experience the best of Malibu living in this breathtaking oceanfront villa. Features an expansive deck and private beach access.',
    5200000, 'Villa', 'FOR SALE', '24000 Pacific Coast Hwy', 'Malibu', 'CA',
    34.0381, -118.6923, 5, 4.5, 450, 
    ARRAY[
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?auto=format&fit=crop&w=1200&q=80'
    ],
    '["Beach Access", "Wine Cellar", "Home Theater"]'::JSONB,
    true
),
(
    '550e8400-e29b-41d4-a716-446655440004',
    'Industrial Chic Loft', 
    'industrial-chic-loft-brooklyn',
    'A beautifully converted industrial space in Brooklyn. High ceilings, exposed brick, and modern finishes.',
    1200000, 'Apartment', 'FOR SALE', '45 Water St', 'Brooklyn', 'NY',
    40.7033, -73.9903, 2, 2, 120, 
    ARRAY[
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1536376074432-bf12177d4f4f?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1502672023488-70e25813efdf?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80'
    ],
    '["Exposed Brick", "Chef Kitchen", "Rooftop Garden"]'::JSONB,
    false
),
(
    '550e8400-e29b-41d4-a716-446655440005',
    'Alpine Retreat Chalet', 
    'alpine-retreat-chalet-aspen',
    'Luxurious mountain retreat in the heart of Aspen. Perfect for ski-in/ski-out access and cozy winter evenings.',
    8500000, 'House', 'FOR SALE', '100 Mountain Way', 'Aspen', 'CO',
    39.1911, -106.8175, 6, 6, 600, 
    ARRAY[
        'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1472224311443-94627a14a48a?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6199bc12a1?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1500382017468-9049fee5c9ce?auto=format&fit=crop&w=1200&q=80'
    ],
    '["Ski-in/Ski-out", "Hot Tub", "Fireplace"]'::JSONB,
    true
),
(
    '550e8400-e29b-41d4-a716-446655440006',
    'Modernist Desert Oasis', 
    'modernist-desert-oasis-palm-springs',
    'Stunning mid-century modern oasis in Palm Springs. Featuring iconic architecture and a private pool.',
    2100000, 'House', 'FOR SALE', '567 Oasis Dr', 'Palm Springs', 'CA',
    33.8303, -116.5453, 4, 3, 280, 
    ARRAY[
        'https://images.unsplash.com/photo-1448630360428-6e2344731678?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1576941089067-2de3c901e126?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1416331108676-a22ccb276e35?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
    ],
    '["Private Pool", "Outdoor Kitchen", "Guest House"]'::JSONB,
    false
),
(
    '550e8400-e29b-41d4-a716-446655440007',
    'Tudor Revival Manor', 
    'tudor-revival-manor-greenwich',
    'Elegant Tudor Revival estate in Greenwich. Manicured gardens and classic architectural details.',
    12500000, 'House', 'FOR SALE', '10 Estate Rd', 'Greenwich', 'CT',
    41.0262, -73.6282, 8, 9, 1200, 
    ARRAY[
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?auto=format&fit=crop&w=1200&q=80'
    ],
    '["Tennis Court", "Library", "Swimming Pool"]'::JSONB,
    true
),
(
    '550e8400-e29b-41d4-a716-446655440008',
    'Lakefront Modern Estate', 
    'lakefront-modern-estate-seattle',
    'Contemporary lakefront estate with private dock and expansive views of Lake Washington.',
    6800000, 'House', 'FOR SALE', '3200 Lakeview Dr', 'Seattle', 'WA',
    47.6062, -122.3321, 5, 5, 550, 
    ARRAY[
        'https://images.unsplash.com/photo-1600585154340-be6199bc12a1?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1500382017468-9049fee5c9ce?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1416331108676-a22ccb276e35?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
    ],
    '["Private Dock", "Home Gym", "Smart Home"]'::JSONB,
    false
)
ON CONFLICT (slug) DO NOTHING;
