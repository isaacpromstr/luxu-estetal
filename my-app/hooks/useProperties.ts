import { mockProperties } from '@/data/mock-properties'

export function useProperties() {
  // In a real app, this would handle state for filtering, loading, etc.
  
  const getPropertyById = (id: string) => {
    return mockProperties.find(p => p.id === id)
  }

  return {
    properties: mockProperties,
    getPropertyById,
  }
}
