import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchPropertyById, uploadImages } from '@/lib/api'
import { mockProperties } from '@/data/mock-properties'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    storage: {
      from: vi.fn(() => ({
        upload: vi.fn(),
        getPublicUrl: vi.fn(),
      })),
    },
  },
}))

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
})
