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
 * Fetches a property by its ID.
 * In a real-world scenario, this would call a backend API.
 * Currently it uses mock data.
 */
export async function fetchPropertyById(id: string): Promise<Property | undefined> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100))
  
  const property = mockProperties.find(p => p.id === id)
  
  // Create a deep copy to avoid mutation issues in components
  return property ? JSON.parse(JSON.stringify(property)) : undefined
}

/**
 * Fetches properties belonging to a specific owner.
 * Currently uses mock data.
 */
export async function fetchPropertiesByOwner(ownerId: string): Promise<Property[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100))
  
  const properties = mockProperties.filter(p => p.ownerId === ownerId)
  
  return JSON.parse(JSON.stringify(properties))
}

/**
 * Fetches all properties.
 * Currently uses mock data.
 */
export async function fetchAllProperties(): Promise<Property[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100))
  
  return JSON.parse(JSON.stringify(mockProperties))
}
