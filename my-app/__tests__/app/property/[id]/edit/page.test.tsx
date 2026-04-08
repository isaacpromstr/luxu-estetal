import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import EditPropertyPage from '@/app/property/[id]/edit/page'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(),
    },
  },
}))

// Mock API
vi.mock('@/lib/api', () => ({
  fetchPropertyById: vi.fn(),
}))

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('notFound')
  }),
  redirect: vi.fn(),
  useRouter: vi.fn(() => ({
    push: vi.fn(),
    refresh: vi.fn(),
  })),
}))

describe('Edit Property Page', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('renders the "Edit Property" heading for authenticated users', async () => {
    const { supabase } = await import('@/lib/supabase')
    const { fetchPropertyById } = await import('@/lib/api')

    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: { id: 'test-user' } } as any },
      error: null,
    })

    vi.mocked(fetchPropertyById).mockResolvedValue({
      id: '1',
      title: 'Villa Test',
      ownerId: 'test-user',
      images: [],
      amenities: [],
      location: { address: '', city: '', state: '' }
    } as any)

    const params = Promise.resolve({ id: '1' })
    const Page = await EditPropertyPage({ params })
    render(Page)
    
    expect(screen.getByRole('heading', { name: /Edit Property/i })).toBeInTheDocument()
  })

  it('calls notFound if property does not exist', async () => {
    const { supabase } = await import('@/lib/supabase')
    const { fetchPropertyById } = await import('@/lib/api')
    const { notFound } = await import('next/navigation')

    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: { id: 'test-user' } } as any },
      error: null,
    })

    vi.mocked(fetchPropertyById).mockResolvedValue(undefined)

    const params = Promise.resolve({ id: 'non-existent' })
    await expect(EditPropertyPage({ params })).rejects.toThrow('notFound')
    
    expect(notFound).toHaveBeenCalled()
  })
})
