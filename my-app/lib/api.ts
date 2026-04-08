import { mockProperties } from '@/data/mock-properties'
import { Property } from './types'
import { supabase } from './supabase'

/**
 * Uploads multiple images to Supabase Storage and returns their public URLs.
 */
export async function uploadImages(files: File[]): Promise<string[]> {
  const uploadPromises = files.map(async (file) => {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
    const filePath = `property-images/${fileName}`

    const { data, error } = await supabase.storage
      .from('property-images')
      .upload(filePath, file)

    if (error) {
      throw error
    }

    const { data: { publicUrl } } = supabase.storage
      .from('property-images')
      .getPublicUrl(filePath)

    return publicUrl
  })

  return Promise.all(uploadPromises)
}

/**
 * Creates a new property record in the 'properties' table.
 */
export async function createProperty(propertyData: Partial<Property>): Promise<Property> {
  // Get current session for owner_id
  const { data: { session } } = await supabase.auth.getSession()
  const owner_id = session?.user?.id || propertyData.ownerId

  // Map data to match database column names
  const dbData = {
    title: propertyData.title,
    description: propertyData.description,
    price: propertyData.price,
    type: propertyData.propertyType,
    status: propertyData.category === 'Buy' ? 'FOR SALE' : 'FOR RENT',
    address: typeof propertyData.location === 'object' ? propertyData.location.address : propertyData.location,
    city: typeof propertyData.location === 'object' ? propertyData.location.city : '',
    state: typeof propertyData.location === 'object' ? propertyData.location.state : '',
    beds: propertyData.beds,
    baths: propertyData.baths,
    sqft: propertyData.area,
    images: propertyData.images,
    amenities: JSON.stringify(propertyData.amenities?.map(a => a.name) || []),
    slug: (propertyData.title || '').toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') + '-' + Date.now(),
    owner_id,
  }

  const { data, error } = await supabase
    .from('properties')
    .insert([dbData])
    .select()
    .single()

  if (error) {
    throw error
  }

  return mapDbToProperty(data)
}

/**
 * Updates an existing property record.
 */
export async function updateProperty(id: string, propertyData: Partial<Property>): Promise<Property> {
  const dbData: any = {
    title: propertyData.title,
    description: propertyData.description,
    price: propertyData.price,
    type: propertyData.propertyType,
    status: propertyData.category === 'Buy' ? 'FOR SALE' : 'FOR RENT',
    address: typeof propertyData.location === 'object' ? propertyData.location.address : propertyData.location,
    city: typeof propertyData.location === 'object' ? propertyData.location.city : '',
    beds: propertyData.beds,
    baths: propertyData.baths,
    sqft: propertyData.area,
    images: propertyData.images,
    amenities: JSON.stringify(propertyData.amenities?.map(a => a.name) || []),
  }

  // Only update owner_id if explicitly provided
  if (propertyData.ownerId) {
    dbData.owner_id = propertyData.ownerId
  }

  const { data, error } = await supabase
    .from('properties')
    .update(dbData)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    throw error
  }

  return mapDbToProperty(data)
}

/**
 * Fetches a property by its ID.
 */
export async function fetchPropertyById(id: string): Promise<Property | undefined> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return undefined // Not found
    throw error
  }

  // Map back to Property type
  return mapDbToProperty(data)
}

/**
 * Fetches properties belonging to a specific owner.
 */
export async function fetchPropertiesByOwner(ownerId: string): Promise<Property[]> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('owner_id', ownerId)
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return (data || []).map(mapDbToProperty)
}

/**
 * Fetches all properties.
 */
export async function fetchAllProperties(): Promise<Property[]> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return (data || []).map(mapDbToProperty)
}

/**
 * Helper function to map database record to Property type.
 */
function mapDbToProperty(data: any): Property {
  return {
    id: data.id,
    title: data.title,
    description: data.description,
    price: data.price,
    priceDisplay: `$${data.price.toLocaleString()}`,
    location: {
      address: data.address,
      city: data.city,
      state: data.state,
    },
    propertyType: data.type as any,
    category: data.status === 'FOR SALE' ? 'Buy' : 'Rent',
    beds: data.beds,
    baths: data.baths,
    area: data.sqft,
    images: data.images || [],
    amenities: (JSON.parse(data.amenities || '[]') as string[]).map(name => ({ id: name.toLowerCase().replace(/ /g, '-'), name })),
    createdAt: data.created_at,
    ownerId: data.owner_id,
    agent: { id: 'agent1', name: 'John Doe', avatarUrl: '/agent1.jpg', rating: 4.5, isTopRated: true },
    badges: [],
    type: data.status === 'FOR SALE' ? 'sale' : 'rent',
  } as Property
}
