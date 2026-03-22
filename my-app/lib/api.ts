import { mockProperties } from '@/data/mock-properties'
import { Property } from './types'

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
 * Fetches all properties.
 * Currently uses mock data.
 */
export async function fetchAllProperties(): Promise<Property[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100))
  
  return JSON.parse(JSON.stringify(mockProperties))
}
