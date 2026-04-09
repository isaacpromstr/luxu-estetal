import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchFavorites, addFavorite, removeFavorite } from '@/lib/api'
import { supabase } from '@/lib/supabase'

// Mock Supabase client
vi.mock('@/lib/supabase', () => {
  const mockFrom = vi.fn().mockReturnThis()
  const mockSelect = vi.fn().mockReturnThis()
  const mockInsert = vi.fn().mockReturnThis()
  const mockDelete = vi.fn().mockReturnThis()
  const mockEq = vi.fn().mockReturnThis()
  const mockSingle = vi.fn().mockReturnThis()
  const mockOrder = vi.fn().mockReturnThis()

  return {
    supabase: {
      from: mockFrom,
      select: mockSelect,
      insert: mockInsert,
      delete: mockDelete,
      eq: mockEq,
      single: mockSingle,
      order: mockOrder,
    },
  }
})

describe('Favorites API', () => {
  const mockUserId = 'user-123'
  const mockPropertyId = 'prop-456'

  beforeEach(() => {
    vi.clearAllMocks()
    
    // Default success mock for from().select().eq().order()
    vi.mocked(supabase.from).mockReturnValue({
      select: vi.fn().mockReturnThis(),
      insert: vi.fn().mockReturnThis(),
      delete: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      single: vi.fn().mockReturnThis(),
      order: vi.fn().mockResolvedValue({ data: [], error: null }),
    } as any)
  })

  describe('fetchFavorites', () => {
    it('should fetch favorite properties for a user', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        order: vi.fn().mockResolvedValue({
          data: [
            {
              property: {
                id: 'prop-1',
                title: 'Test Property',
                price: 100000,
                status: 'FOR SALE',
                amenities: '["Wifi"]',
              }
            }
          ],
          error: null
        }),
      } as any)

      const result = await fetchFavorites(mockUserId)
      expect(result).toHaveLength(1)
      expect(result[0].title).toBe('Test Property')
      expect(result[0].isFavorite).toBe(true)
    })
  })

  describe('addFavorite', () => {
    it('should insert a new favorite record', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        insert: vi.fn().mockResolvedValue({ error: null }),
      } as any)
      
      await expect(addFavorite(mockUserId, mockPropertyId)).resolves.toBeUndefined()
    })
  })

  describe('removeFavorite', () => {
    it('should delete a favorite record', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        delete: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        // Last eq() returns the final result
        // Wait, removeFavorite calls .eq() twice.
      } as any)
      
      // Better mock for chained eq
      const mockEq = vi.fn().mockReturnThis()
      mockEq.mockReturnValueOnce({ eq: vi.fn().mockResolvedValue({ error: null }) })

      vi.mocked(supabase.from).mockReturnValue({
        delete: vi.fn().mockReturnThis(),
        eq: mockEq,
      } as any)
      
      await expect(removeFavorite(mockUserId, mockPropertyId)).resolves.toBeUndefined()
    })
  })
})
