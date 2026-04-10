import { render, screen, waitFor } from '@testing-library/react'
import SavedHomesPage from '@/app/saved/page'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { supabase } from '@/lib/supabase'
import * as api from '@/lib/api'
import { useFavorites } from '@/hooks/useFavorites'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(),
      onAuthStateChange: vi.fn(() => ({
        data: { subscription: { unsubscribe: vi.fn() } },
      })),
    },
  },
}))

// Mock next/navigation
vi.mock('next/navigation', () => ({
  usePathname: vi.fn(() => '/saved'),
  useRouter: vi.fn(() => ({
    push: vi.fn(),
  })),
}))

// Mock API
vi.mock('@/lib/api', () => ({
  fetchFavorites: vi.fn(),
}))

// Mock components to avoid deep rendering issues
vi.mock('@/components/Navbar', () => ({
  Navbar: () => <div data-testid="navbar" />
}))

// Mock hooks
vi.mock('@/hooks/useFavorites', () => ({
  useFavorites: vi.fn(),
}))

describe('SavedHomesPage', () => {
  let mockFavoritesData: any[] = []

  beforeEach(() => {
    vi.clearAllMocks()
    mockFavoritesData = []
    
    // Default to authenticated
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: {
        session: {
          user: { id: 'user-123', email: 'test@example.com' }
        } as any
      },
      error: null,
    })
    
    // Setup useFavorites mock to use mockFavoritesData
    vi.mocked(useFavorites).mockImplementation(() => ({
      favorites: mockFavoritesData,
      loading: false,
      isFavorite: vi.fn(),
      toggleFavorite: vi.fn(),
      refresh: vi.fn(),
    }))
  })

  it('renders the "Saved Homes" title', async () => {
    render(<SavedHomesPage />)
    expect(await screen.findByText(/Saved Homes/i)).toBeInTheDocument()
  })

  it('shows restricted message when unauthenticated', async () => {
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: null },
      error: null,
    })

    render(<SavedHomesPage />)
    expect(await screen.findByText(/restringido/i)).toBeInTheDocument()
  })

  it('shows empty state message when there are no favorites', async () => {
    render(<SavedHomesPage />)
    expect(await screen.findByText(/no tienes favoritos/i)).toBeInTheDocument()
  })

  it('renders property cards when favorites are present', async () => {
    mockFavoritesData = [
      { id: '1', title: 'Luxury Villa', priceDisplay: '$1,000,000', badges: ['FOR SALE'], images: ['v.jpg'], beds: 4, baths: 3, area: 300, location: 'City', category: 'Buy', price: 1000000, createdAt: new Date().toISOString() },
      { id: '2', title: 'Modern Apartment', priceDisplay: '$500,000', badges: ['FOR RENT'], images: ['a.jpg'], beds: 2, baths: 1, area: 100, location: 'City', category: 'Rent', price: 500000, createdAt: new Date().toISOString() }
    ]

    render(<SavedHomesPage />)
    
    expect(await screen.findByText('Luxury Villa')).toBeInTheDocument()
    expect(screen.getByText('Modern Apartment')).toBeInTheDocument()
  })

  it('toggles between grid and list views', async () => {
    mockFavoritesData = [
      { id: '1', title: 'Luxury Villa', priceDisplay: '$1,000,000', badges: ['FOR SALE'], images: ['v.jpg'], beds: 4, baths: 3, area: 300, location: 'City', category: 'Buy', price: 1000000, createdAt: new Date().toISOString() }
    ]

    const { fireEvent } = await import('@testing-library/react')
    render(<SavedHomesPage />)
    
    const listButton = await screen.findByRole('button', { name: /list view/i })
    fireEvent.click(listButton)
    expect(listButton).toBeInTheDocument()
    
    const gridButton = screen.getByRole('button', { name: /grid view/i })
    fireEvent.click(gridButton)
    expect(gridButton).toBeInTheDocument()
  })

  it('filters properties by status', async () => {
    mockFavoritesData = [
      { id: '1', title: 'Villa For Sale', priceDisplay: '$1M', badges: ['FOR SALE'], images: ['v.jpg'], beds: 4, baths: 3, area: 300, location: 'City', category: 'Buy', price: 1000000, createdAt: new Date().toISOString() },
      { id: '2', title: 'Apartment For Rent', priceDisplay: '$2k', badges: ['FOR RENT'], images: ['a.jpg'], beds: 2, baths: 1, area: 100, location: 'City', category: 'Rent', price: 2000, createdAt: new Date().toISOString() }
    ]

    const { fireEvent } = await import('@testing-library/react')
    render(<SavedHomesPage />)
    
    expect(await screen.findByText('Villa For Sale')).toBeInTheDocument()
    expect(screen.getByText('Apartment For Rent')).toBeInTheDocument()
    
    const rentFilter = screen.getByRole('tab', { name: /rent/i })
    fireEvent.click(rentFilter)
    
    await waitFor(() => {
      expect(screen.queryByText('Villa For Sale')).not.toBeInTheDocument()
      expect(screen.getByText('Apartment For Rent')).toBeInTheDocument()
    })
  })

  it('sorts properties by price', async () => {
    mockFavoritesData = [
      { id: '1', title: 'Expensive House', price: 2000, priceDisplay: '$2000', badges: ['FOR SALE'], images: ['v.jpg'], beds: 4, baths: 3, area: 300, location: 'City', category: 'Buy', createdAt: new Date().toISOString() },
      { id: '2', title: 'Cheap House', price: 1000, priceDisplay: '$1000', badges: ['FOR SALE'], images: ['a.jpg'], beds: 2, baths: 1, area: 100, location: 'City', category: 'Buy', createdAt: new Date().toISOString() }
    ]

    const { fireEvent } = await import('@testing-library/react')
    render(<SavedHomesPage />)
    
    let titles = await screen.findAllByRole('heading', { level: 3 })
    expect(titles[0]).toHaveTextContent('Expensive House')
    expect(titles[1]).toHaveTextContent('Cheap House')

    const sortSelect = screen.getByRole('combobox', { name: /sort by/i })
    fireEvent.change(sortSelect, { target: { value: 'price_asc' } })

    await waitFor(() => {
      titles = screen.getAllByRole('heading', { level: 3 })
      expect(titles[0]).toHaveTextContent('Cheap House')
      expect(titles[1]).toHaveTextContent('Expensive House')
    })
  })
})
