import { render, screen, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import DashboardPage from '@/app/dashboard/properties/page'
import { supabase } from '@/lib/supabase'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(() => Promise.resolve({ 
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
        error: null 
      })),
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

// Mock next/navigation
vi.mock('next/navigation', () => ({
  usePathname: vi.fn(() => '/dashboard/properties'),
  useRouter: vi.fn(() => ({
    push: vi.fn(),
  })),
}))

// Mocking the API call
vi.mock('@/lib/api', () => ({
  fetchPropertiesByOwner: vi.fn().mockResolvedValue([]),
  fetchUserProfiles: vi.fn(() => Promise.resolve([])),
}))

const mockProperties = [
  {
    id: '1',
    title: 'Test Property 1',
    priceDisplay: '$1,000,000',
    location: { address: 'Test Location', city: 'Test City', state: 'TS' },
    propertyType: 'House',
    category: 'Buy',
    beds: 3,
    baths: 2,
    area: 150,
    images: ['https://test.com/image.jpg'],
    badges: [],
    createdAt: new Date().toISOString(),
    ownerId: 'test-user',
    agent: { id: 'agent1', name: 'John Doe', avatarUrl: '/agent1.jpg', rating: 4.5, isTopRated: true },
  },
]

describe('Property Management Dashboard Page', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the "My Properties" heading', async () => {
    render(<DashboardPage />)
    expect(await screen.findByRole('heading', { name: /Mis Propiedades/i })).toBeInTheDocument()
  })

  it('shows an empty state when no properties are found', async () => {
    render(<DashboardPage />)
    expect(await screen.findByText(/No tienes ninguna propiedad en venta todavía/i)).toBeInTheDocument()
  })

  it('renders a list of properties when data is provided', async () => {
    const { fetchPropertiesByOwner } = await import('@/lib/api')
    vi.mocked(fetchPropertiesByOwner).mockResolvedValue(mockProperties as any)

    render(<DashboardPage />)

    expect(await screen.findByText('Test Property 1')).toBeInTheDocument()
    expect(screen.getByText('$1,000,000')).toBeInTheDocument()
  })

  it('contains the responsive grid layout classes', async () => {
    const { fetchPropertiesByOwner } = await import('@/lib/api')
    vi.mocked(fetchPropertiesByOwner).mockResolvedValue(mockProperties as any)

    render(<DashboardPage />)
    
    const propTitle = await screen.findByText('Test Property 1')
    const grid = propTitle.closest('.grid')
    expect(grid).toHaveClass('grid-cols-1')
    expect(grid).toHaveClass('md:grid-cols-2')
    expect(grid).toHaveClass('lg:grid-cols-3')
  })
})
