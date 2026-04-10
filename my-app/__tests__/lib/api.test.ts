import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchPropertyById, uploadImages, createProperty } from '@/lib/api'
import { mockProperties } from '@/data/mock-properties'
import { Property } from '@/lib/types'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(() => Promise.resolve({ data: { session: null }, error: null })),
    },
    storage: {
      from: vi.fn(() => ({
        upload: vi.fn(),
        getPublicUrl: vi.fn(),
      })),
    },
    from: vi.fn(() => ({
      insert: vi.fn(() => ({
        select: vi.fn(() => ({
          single: vi.fn(),
        })),
      })),
      select: vi.fn(() => ({
        single: vi.fn(),
      })),
    })),
  },
}))

describe('api service', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  describe('fetchPropertyById', () => {
    it('should return a mapped property when given a valid ID', async () => {
      const { supabase } = await import('@/lib/supabase')
      const mockId = '550e8400-e29b-41d4-a716-446655440000'
      const mockDbProperty = {
        id: mockId,
        title: 'Villa Test',
        description: 'Desc',
        price: 100000,
        type: 'Villa',
        status: 'FOR SALE',
        address: 'Addr',
        city: 'City',
        state: 'ST',
        beds: 2,
        baths: 1,
        sqft: 100,
        images: ['img1'],
        amenities: '["Pool"]',
        created_at: new Date().toISOString(),
        owner_id: 'owner1'
      }

      const mockSingle = vi.fn().mockResolvedValue({ data: mockDbProperty, error: null })
      const mockEq = vi.fn().mockReturnValue({ single: mockSingle })
      const mockSelect = vi.fn().mockReturnValue({ eq: mockEq })
      
      vi.mocked(supabase.from).mockReturnValue({
        select: mockSelect,
      } as any)

      const property = await fetchPropertyById(mockId)
      expect(property).toBeDefined()
      expect(property?.id).toBe(mockId)
      expect(property?.title).toBe('Villa Test')
      expect(property?.amenities[0].name).toBe('Pool')
    })

    it('should return undefined when property is not found', async () => {
      const { supabase } = await import('@/lib/supabase')
      const mockId = '00000000-0000-0000-0000-000000000000'
      const mockSingle = vi.fn().mockResolvedValue({ data: null, error: { code: 'PGRST116' } })
      const mockEq = vi.fn().mockReturnValue({ single: mockSingle })
      const mockSelect = vi.fn().mockReturnValue({ eq: mockEq })
      
      vi.mocked(supabase.from).mockReturnValue({
        select: mockSelect,
      } as any)

      const property = await fetchPropertyById(mockId)
      expect(property).toBeUndefined()
    })
  })

  describe('uploadImages', () => {
    it('should upload multiple images and return their URLs', async () => {
      const { supabase } = await import('@/lib/supabase')
      const mockUpload = vi.fn().mockResolvedValue({ data: { path: 'test-path' }, error: null })
      const mockGetPublicUrl = vi.fn().mockReturnValue({ data: { publicUrl: 'https://test.com/image.jpg' } })
      
      vi.mocked(supabase.storage.from).mockReturnValue({
        upload: mockUpload,
        getPublicUrl: mockGetPublicUrl,
      } as any)

      const files = [new File([''], 'test1.jpg'), new File([''], 'test2.jpg')]
      const urls = await uploadImages(files)

      expect(urls).toHaveLength(2)
      expect(urls[0]).toBe('https://test.com/image.jpg')
      expect(mockUpload).toHaveBeenCalledTimes(2)
    })

    it('should throw an error if any upload fails', async () => {
      const { supabase } = await import('@/lib/supabase')
      const mockUpload = vi.fn().mockResolvedValue({ data: null, error: new Error('Upload failed') })
      
      vi.mocked(supabase.storage.from).mockReturnValue({
        upload: mockUpload,
      } as any)

      const files = [new File([''], 'test1.jpg')]
      await expect(uploadImages(files)).rejects.toThrow('Upload failed')
    })
  })

  describe('createProperty', () => {
    it('should insert a new property and return the created record', async () => {
      const { supabase } = await import('@/lib/supabase')
      
      // Mock session for createProperty
      vi.mocked(supabase.auth.getSession).mockResolvedValue({
        data: { session: { user: { id: 'test-user' } } as any },
        error: null
      })

      const mockPropertyData: Partial<Property> = {
        title: 'New Luxury Villa',
        description: 'A beautiful villa',
        price: 1500000,
        propertyType: 'Villa',
        category: 'Buy',
        location: {
          address: '123 Test St',
          city: 'Test City',
          state: 'TS'
        },
        beds: 4,
        baths: 3,
        area: 350,
        images: ['url1', 'url2'],
        amenities: [{ id: 'pool', name: 'Pool' }, { id: 'gym', name: 'Gym' }]
      }

      const mockDbResponse = {
        id: 'new-id',
        title: 'New Luxury Villa',
        description: 'A beautiful villa',
        price: 1500000,
        type: 'Villa',
        status: 'FOR SALE',
        address: '123 Test St',
        city: 'Test City',
        state: 'TS',
        beds: 4,
        baths: 3,
        sqft: 350,
        images: ['url1', 'url2'],
        amenities: '["Pool", "Gym"]',
        created_at: new Date().toISOString(),
        owner_id: 'test-user'
      }
      
      const mockSingle = vi.fn().mockResolvedValue({ data: mockDbResponse, error: null })
      const mockSelect = vi.fn().mockReturnValue({ single: mockSingle })
      const mockInsert = vi.fn().mockReturnValue({ select: mockSelect })
      
      vi.mocked(supabase.from).mockReturnValue({
        insert: mockInsert,
      } as any)

      const result = await createProperty(mockPropertyData)

      expect(result.id).toBe('new-id')
      expect(result.title).toBe('New Luxury Villa')
      expect(result.amenities).toHaveLength(2)
      expect(mockInsert).toHaveBeenCalledWith([expect.objectContaining({
        title: 'New Luxury Villa',
        price: 1500000,
        type: 'Villa',
        status: 'FOR SALE',
      })])
    })

    it('should throw an error if insertion fails', async () => {
      const { supabase } = await import('@/lib/supabase')
      
      // Mock session for createProperty
      vi.mocked(supabase.auth.getSession).mockResolvedValue({
        data: { session: { user: { id: 'test-user' } } as any },
        error: null
      })

      const mockSingle = vi.fn().mockResolvedValue({ data: null, error: new Error('Database error') })
      const mockSelect = vi.fn().mockReturnValue({ single: mockSingle })
      const mockInsert = vi.fn().mockReturnValue({ select: mockSelect })
      
      vi.mocked(supabase.from).mockReturnValue({
        insert: mockInsert,
      } as any)

      await expect(createProperty({})).rejects.toThrow('Database error')
    })
  })
})
