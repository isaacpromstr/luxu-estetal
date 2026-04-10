import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createViewing, fetchUserViewings } from '@/lib/api'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      insert: vi.fn(() => ({
        select: vi.fn(() => ({
          single: vi.fn(),
        })),
      })),
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          order: vi.fn(),
        })),
      })),
    })),
  },
}))

describe('api service - viewings', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  describe('createViewing', () => {
    it('should insert a new viewing and return the mapped record', async () => {
      const { supabase } = await import('@/lib/supabase')
      
      const mockViewingData = {
        propertyId: 'prop-1',
        userId: 'user-1',
        scheduledDate: '2026-10-10',
        scheduledTime: '10:00:00',
        message: 'Looking forward to seeing it!'
      }

      const mockDbResponse = {
        id: 'viewing-1',
        property_id: 'prop-1',
        user_id: 'user-1',
        scheduled_date: '2026-10-10',
        scheduled_time: '10:00:00',
        message: 'Looking forward to seeing it!',
        status: 'PENDING',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
      
      const mockSingle = vi.fn().mockResolvedValue({ data: mockDbResponse, error: null })
      const mockSelect = vi.fn().mockReturnValue({ single: mockSingle })
      const mockInsert = vi.fn().mockReturnValue({ select: mockSelect })
      
      vi.mocked(supabase.from).mockReturnValue({
        insert: mockInsert,
      } as any)

      const result = await createViewing(mockViewingData)

      expect(result.id).toBe('viewing-1')
      expect(result.status).toBe('PENDING')
      expect(mockInsert).toHaveBeenCalledWith([expect.objectContaining({
        property_id: 'prop-1',
        scheduled_date: '2026-10-10',
      })])
    })
  })

  describe('fetchUserViewings', () => {
    it('should fetch and map user viewings with property data', async () => {
      const { supabase } = await import('@/lib/supabase')
      
      const mockDbResponse = [
        {
          id: 'viewing-1',
          property_id: 'prop-1',
          user_id: 'user-1',
          scheduled_date: '2026-10-10',
          scheduled_time: '10:00:00',
          status: 'PENDING',
          property: {
            id: 'prop-1',
            title: 'Test Property',
            price: 500000,
            images: ['img1']
          }
        }
      ]

      const mockOrder = vi.fn().mockResolvedValue({ data: mockDbResponse, error: null })
      const mockEq = vi.fn().mockReturnValue({ order: mockOrder })
      const mockSelect = vi.fn().mockReturnValue({ eq: mockEq })
      
      vi.mocked(supabase.from).mockReturnValue({
        select: mockSelect,
      } as any)

      const results = await fetchUserViewings('user-1')

      expect(results).toHaveLength(1)
      expect(results[0].id).toBe('viewing-1')
      expect(results[0].property?.title).toBe('Test Property')
      expect(mockSelect).toHaveBeenCalledWith(expect.stringContaining('property:properties(*)'))
    })
  })
})
