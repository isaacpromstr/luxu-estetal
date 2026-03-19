import { mockProperties } from '@/data/mock-properties'

export function useProperties() {
  // In a real app, this would handle state for filtering, loading, etc.
  return {
    properties: mockProperties,
  }
}
