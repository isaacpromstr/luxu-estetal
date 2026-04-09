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
 * Helper to check if a string is a valid UUID.
 */
function isUUID(id: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  return uuidRegex.test(id)
}

/**
 * Fetches a property by its ID.
 */
export async function fetchPropertyById(id: string): Promise<Property | undefined> {
  // If it's not a UUID, it's likely a mock ID, so we check mock data first
  if (!isUUID(id)) {
    console.log('Non-UUID detected, checking mock data')
    return mockProperties.find(p => p.id === id)
  }

  try {
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      if (error.code === 'PGRST116') return undefined // Not found
      throw error
    }

    return mapDbToProperty(data)
  } catch (error) {
    // If DB fails (e.g. table doesn't exist), fallback to mock
    return mockProperties.find(p => p.id === id)
  }
}

/**
 * Fetches properties belonging to a specific owner.
 */
export async function fetchPropertiesByOwner(ownerId: string): Promise<Property[]> {
  // If it's not a UUID, we check mock data
  if (!isUUID(ownerId)) {
    console.log('Non-UUID owner detected, checking mock data')
    return mockProperties.filter(p => p.ownerId === ownerId)
  }

  try {
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .eq('owner_id', ownerId)
      .order('created_at', { ascending: false })

    if (error) {
      // Fallback: If column doesn't exist (Error 42703), fetch all and filter in JS
      if (error.code === '42703' || error.code === '22P02') {
        const allProperties = await fetchAllProperties()
        return allProperties.filter(p => p.ownerId === ownerId)
      }
      throw error
    }

    return (data || []).map(mapDbToProperty)
  } catch (error: any) {
    // Generic fallback for any DB connection/schema issues
    const allProperties = await fetchAllProperties()
    return allProperties.filter(p => p.ownerId === ownerId)
  }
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
    priceDisplay: `$${(data.price || 0).toLocaleString()}`,
    location: {
      address: data.address || '',
      city: data.city || '',
      state: data.state || '',
    },
    propertyType: data.type as any,
    category: data.status === 'FOR SALE' ? 'Buy' : 'Rent',
    beds: data.beds || 0,
    baths: data.baths || 0,
    area: data.sqft || 0,
    images: data.images || [],
    amenities: (JSON.parse(data.amenities || '[]') as string[]).map(name => ({ id: name.toLowerCase().replace(/ /g, '-'), name })),
    createdAt: data.created_at,
    ownerId: data.owner_id || 'agent1', // Fallback to agent1 if column missing
    agent: { id: 'agent1', name: 'John Doe', avatarUrl: '/agent1.jpg', rating: 4.5, isTopRated: true },
    badges: [],
    type: data.status === 'FOR SALE' ? 'sale' : 'rent',
  } as Property
}
