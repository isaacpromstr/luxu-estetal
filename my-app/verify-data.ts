import { fetchPropertyById } from './lib/api';

async function verify() {
  console.log('Fetching property with ID: 1...');
  const property = await fetchPropertyById('1');
  if (property) {
    console.log('SUCCESS: Property found!');
    console.log('Title:', property.title);
    console.log('Price:', property.priceDisplay);
    console.log('Address:', typeof property.location === 'string' ? property.location : property.location.address);
    console.log('Number of images:', property.images.length);
  } else {
    console.log('FAILURE: Property not found.');
  }
}

verify().catch(console.error);
