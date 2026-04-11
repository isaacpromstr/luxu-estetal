import { mockProperties } from '@/data/mock-properties'
import { Property, UserProfile, UserRole, UserStatus } from './types'
import { supabase } from './supabase'

/**
 * Uploads a user avatar to Supabase Storage and returns its public URL.
 */
export async function uploadAvatar(userId: string, file: File): Promise<string> {
  const fileExt = file.name.split('.').pop()
  const fileName = `${userId}-${Date.now()}.${fileExt}`
  const filePath = `avatars/${fileName}`

  const { data, error } = await supabase.storage
    .from('avatars')
    .upload(filePath, file, {
      upsert: true,
      contentType: file.type,
    })

  if (error) {
    console.error('Error uploading avatar:', error)
    throw error
  }

  const { data: { publicUrl } } = supabase.storage
    .from('avatars')
    .getPublicUrl(filePath)

  return publicUrl
}

/**
 * Fetches all user profiles with optional search query.
 */
export async function fetchUserProfiles(searchQuery?: string): Promise<UserProfile[]> {
  let query = supabase
    .from('profiles')
    .select('*')
    .order('full_name', { ascending: true })

  if (searchQuery) {
    query = query.or(`full_name.ilike.%${searchQuery}%,id.eq.${searchQuery},email.ilike.%${searchQuery}%`)
  }

  const { data, error } = await query

  if (error) {
    console.error('Error fetching profiles:', error)
    throw error
  }

  return (data || []).map(mapDbToUserProfile)
}

/**
 * Updates a user profile's role or status.
 */
export async function updateUserProfile(id: string, updates: { role?: UserRole, status?: UserStatus }): Promise<UserProfile> {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Error updating profile:', error)
    throw error
  }

  return mapDbToUserProfile(data)
}

/**
 * Helper function to map database record to UserProfile type.
 */
function mapDbToUserProfile(data: any): UserProfile {
  return {
    id: data.id,
    fullName: data.full_name || '',
    avatarUrl: data.avatar_url || '',
    email: data.email || '',
    role: data.role as UserRole,
    status: data.status as UserStatus,
    totalSales: data.total_sales || 0,
    propertiesSold: data.properties_sold || 0,
    updatedAt: data.updated_at,
    isConnected: false, // In a real app, this might come from real-time presence
  }
}

/**
 * Uploads multiple images to Supabase Storage and returns their public URLs.
 */
export async function uploadImages(files: File[]): Promise<string[]> {
  const uploadPromises = files.map(async (file) => {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
    const filePath = `${fileName}` // Upload to root of bucket for simplicity

    console.log(`Attempting to upload: ${filePath} to bucket 'property-images'`)
    
    const { data, error } = await supabase.storage
      .from('property-images')
      .upload(filePath, file)

    if (error) {
      console.error('Storage upload detailed error:', {
        name: error.name,
        message: error.message,
        statusCode: (error as any).statusCode,
        originalError: error
      })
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
  // Get current session for owner_id if not provided
  let owner_id = propertyData.ownerId
  if (!owner_id) {
    const { data: { session } } = await supabase.auth.getSession()
    owner_id = session?.user?.id
  }

  if (!owner_id) {
    throw new Error('Authentication required to create a property')
  }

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
    console.error('Supabase error:', error)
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
 * Fetches favorite properties for a specific user.
 */
export async function fetchFavorites(userId: string): Promise<Property[]> {
  const { data, error } = await supabase
    .from('favorites')
    .select('property:properties(*)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching favorites:', error)
    throw error
  }

  return (data || []).map((item: any) => ({
    ...mapDbToProperty(item.property),
    isFavorite: true,
  }))
}

/**
 * Adds a property to a user's favorites.
 */
export async function addFavorite(userId: string, propertyId: string): Promise<void> {
  const { error } = await supabase
    .from('favorites')
    .insert([{ user_id: userId, property_id: propertyId }])

  if (error) {
    // If it's a unique constraint violation, it's already a favorite, so we ignore
    if (error.code === '23505') return
    console.error('Error adding favorite:', {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint
    })
    throw error
  }
}

/**
 * Removes a property from a user's favorites.
 */
export async function removeFavorite(userId: string, propertyId: string): Promise<void> {
  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', userId)
    .eq('property_id', propertyId)

  if (error) {
    console.error('Error removing favorite:', {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint
    })
    throw error
  }
}

/**
 * Creates a new viewing/visit request.
 */
export async function createViewing(viewingData: {
  propertyId: string;
  userId: string;
  scheduledDate: string;
  scheduledTime: string;
  message?: string;
}): Promise<Viewing> {
  const dbData = {
    property_id: viewingData.propertyId,
    user_id: viewingData.userId,
    scheduled_date: viewingData.scheduledDate,
    scheduled_time: viewingData.scheduledTime,
    message: viewingData.message,
  }

  const { data, error } = await supabase
    .from('viewings')
    .insert([dbData])
    .select()
    .single()

  if (error) {
    console.error('Error creating viewing:', error)
    throw error
  }

  return mapDbToViewing(data)
}

/**
 * Fetches all viewings for a specific user.
 */
export async function fetchUserViewings(userId: string): Promise<Viewing[]> {
  const { data, error } = await supabase
    .from('viewings')
    .select('*, property:properties(*)')
    .eq('user_id', userId)
    .order('scheduled_date', { ascending: true })

  if (error) {
    console.error('Error fetching user viewings:', error)
    throw error
  }

  return (data || []).map(mapDbToViewing)
}

/**
 * Helper to map database record to Viewing type.
 */
function mapDbToViewing(data: any): Viewing {
  return {
    id: data.id,
    propertyId: data.property_id,
    userId: data.user_id,
    scheduledDate: data.scheduled_date,
    scheduledTime: data.scheduled_time,
    message: data.message,
    status: data.status,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
    property: data.property ? mapDbToProperty(data.property) : undefined,
  }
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
    return mockProperties.find(p => p.id === id)
  }

  try {
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .eq('id', id)
      .single()

    if (error || !data) {
      // Fallback to mock if not found or error (e.g. table missing)
      return mockProperties.find(p => p.id === id)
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
  // Handle amenities which might be a JSON string or already an array (Supabase often auto-parses JSONB)
  let amenitiesList: string[] = []
  try {
    if (Array.isArray(data.amenities)) {
      amenitiesList = data.amenities
    } else if (typeof data.amenities === 'string') {
      amenitiesList = JSON.parse(data.amenities)
    }
  } catch (e) {
    console.error('Error parsing amenities:', e, data.amenities)
    amenitiesList = []
  }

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
    amenities: amenitiesList.map(name => ({ id: name.toLowerCase().replace(/ /g, '-'), name })),
    createdAt: data.created_at,
    ownerId: data.owner_id || 'agent1', // Fallback to agent1 if column missing
    agent: { id: 'agent1', name: 'John Doe', avatarUrl: '/agent1.jpg', rating: 4.5, isTopRated: true },
    badges: [],
    type: data.status === 'FOR SALE' ? 'sale' : 'rent',
  } as Property
}
