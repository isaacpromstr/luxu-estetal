import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import EditPropertyPage from '@/app/property/[id]/edit/page'
import { supabase } from '@/lib/supabase'
import React, { Suspense } from 'react'

// Mock React.use
vi.mock('react', async () => {
  const actual = await vi.importActual('react')
  return {
    ...actual,
    use: vi.fn((promise) => {
      if (promise && typeof promise.then === 'function') {
        // Simple synchronous resolution for tests if possible
        // But for now let's just return a fixed value if it's our params mock
        return { id: '1' } 
      }
      return actual.use(promise)
    }),
  }
})

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(),
      onAuthStateChange: vi.fn(() => ({
        data: { subscription: { unsubscribe: vi.fn() } },
      })),
    },
    channel: vi.fn(() => ({
      on: vi.fn().mockReturnThis(),
      subscribe: vi.fn().mockReturnThis(),
    })),
  },
}))

// Mock API
vi.mock('@/lib/api', () => ({
  fetchPropertyById: vi.fn(),
  fetchUserProfiles: vi.fn(() => Promise.resolve([])),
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
  usePathname: vi.fn(() => '/property/1/edit'),
}))

// Mock components
vi.mock('@/components/Navbar', () => ({
  Navbar: () => <div data-testid="navbar" />,
}))
vi.mock('@/components/PropertyForm', () => ({
  PropertyForm: () => <div data-testid="property-form" />,
}))

describe('Edit Property Page', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the "Editar Propiedad" heading for authenticated users', async () => {
    const { fetchPropertyById } = await import('@/lib/api')

    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { 
        session: { 
          user: { 
            id: 'test-user',
            user_metadata: {
              full_name: 'Test User',
              avatar_url: 'https://example.com/avatar.jpg'
            }
          } 
        } 
      },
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
    render(
      <Suspense fallback={<div>Loading...</div>}>
        <EditPropertyPage params={params} />
      </Suspense>
    )
    
    expect(await screen.findByRole('heading', { name: /Editar Propiedad/i })).toBeInTheDocument()
  })

  it('shows error if property does not exist', async () => {
    const { fetchPropertyById } = await import('@/lib/api')

    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { 
        session: { 
          user: { 
            id: 'test-user',
            user_metadata: {
              full_name: 'Test User',
              avatar_url: 'https://example.com/avatar.jpg'
            }
          } 
        } 
      },
      error: null,
    })

    vi.mocked(fetchPropertyById).mockResolvedValue(undefined)

    const params = Promise.resolve({ id: 'non-existent' })
    render(
      <Suspense fallback={<div>Loading...</div>}>
        <EditPropertyPage params={params} />
      </Suspense>
    )
    
    expect(await screen.findByText(/Property Not Found/i)).toBeInTheDocument()
  })
})
