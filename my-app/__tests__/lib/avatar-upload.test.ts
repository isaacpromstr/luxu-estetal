import { describe, it, expect, vi, beforeEach } from 'vitest'
import { uploadAvatar } from '../../lib/api'
import { supabase } from '../../lib/supabase'

// Mock Supabase
vi.mock('../../lib/supabase', () => ({
  supabase: {
    storage: {
      from: vi.fn(() => ({
        upload: vi.fn(),
        getPublicUrl: vi.fn(),
      })),
    },
  },
}))

describe('uploadAvatar', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('should upload an avatar and return its public URL', async () => {
    const mockUpload = vi.fn().mockResolvedValue({ data: { path: 'avatar-path.jpg' }, error: null })
    const mockGetPublicUrl = vi.fn().mockReturnValue({ data: { publicUrl: 'https://test.com/avatar.jpg' } })
    
    vi.mocked(supabase.storage.from).mockReturnValue({
      upload: mockUpload,
      getPublicUrl: mockGetPublicUrl,
    } as any)

    const file = new File([''], 'avatar.jpg', { type: 'image/jpeg' })
    const userId = 'user-123'
    const url = await uploadAvatar(userId, file)

    expect(url).toBe('https://test.com/avatar.jpg')
    expect(mockUpload).toHaveBeenCalledWith(
      expect.stringContaining('user-123'),
      file,
      expect.any(Object)
    )
  })

  it('should throw an error if upload fails', async () => {
    const mockUpload = vi.fn().mockResolvedValue({ data: null, error: new Error('Upload failed') })
    
    vi.mocked(supabase.storage.from).mockReturnValue({
      upload: mockUpload,
    } as any)

    const file = new File([''], 'avatar.jpg')
    await expect(uploadAvatar('user-123', file)).rejects.toThrow('Upload failed')
  })
})
