import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchPropertyById } from '@/lib/api'
import { mockProperties } from '@/data/mock-properties'

describe('api service', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    // By default, we might use mock data in tests unless we explicitly mock fetch
  })

  describe('fetchPropertyById', () => {
    it('should return a property when given a valid ID', async () => {
      const property = await fetchPropertyById('1')
      expect(property).toBeDefined()
      expect(property?.id).toBe('1')
      expect(property?.title).toBe(mockProperties[0].title)
    })

    it('should return undefined when given an invalid ID', async () => {
      const property = await fetchPropertyById('non-existent')
      expect(property).toBeUndefined()
    })
  })
})
