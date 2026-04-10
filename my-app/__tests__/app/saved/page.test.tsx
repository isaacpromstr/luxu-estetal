import { render, screen, waitFor } from '@testing-library/react'
import SavedHomesPage from '@/app/saved/page'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { supabase } from '@/lib/supabase'
import * as api from '@/lib/api'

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

// Mock components to avoid deep rendering issues if needed
vi.mock('@/components/Navbar', () => ({
  Navbar: () => <div data-testid="navbar" />
}))

describe('SavedHomesPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Default to authenticated for most tests
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: {
        session: {
          user: { id: 'user-123', email: 'test@example.com' }
        } as any
      },
      error: null,
    })
    vi.mocked(api.fetchFavorites).mockResolvedValue([])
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
    // The specific message from the PRD
    expect(await screen.findByText(/no tienes favoritos/i)).toBeInTheDocument()
  })

  it('renders property cards when favorites are present', async () => {
    const mockFavorites = [
      { id: '1', title: 'Luxury Villa', priceDisplay: '$1,000,000', badges: ['FOR SALE'], images: ['v.jpg'], beds: 4, baths: 3, area: 300, location: 'City', category: 'Buy' },
      { id: '2', title: 'Modern Apartment', priceDisplay: '$500,000', badges: ['FOR RENT'], images: ['a.jpg'], beds: 2, baths: 1, area: 100, location: 'City', category: 'Rent' }
    ]
    vi.mocked(api.fetchFavorites).mockResolvedValue(mockFavorites as any)

    render(<SavedHomesPage />)
    
    expect(await screen.findByText('Luxury Villa')).toBeInTheDocument()
    expect(screen.getByText('Modern Apartment')).toBeInTheDocument()
  })

  it('toggles between grid and list views', async () => {
    const mockFavorites = [
      { id: '1', title: 'Luxury Villa', priceDisplay: '$1,000,000', badges: ['FOR SALE'], images: ['v.jpg'], beds: 4, baths: 3, area: 300, location: 'City', category: 'Buy' }
    ]
    vi.mocked(api.fetchFavorites).mockResolvedValue(mockFavorites as any)

    const { fireEvent } = await import('@testing-library/react')
    render(<SavedHomesPage />)
    
    // Check for Grid/List buttons - assuming they have aria-labels
    const listButton = await screen.findByRole('button', { name: /list view/i })
    fireEvent.click(listButton)
    
    expect(listButton).toBeInTheDocument()
    
    const gridButton = screen.getByRole('button', { name: /grid view/i })
    fireEvent.click(gridButton)
    expect(gridButton).toBeInTheDocument()
  })

  it('filters properties by status', async () => {
    const mockFavorites = [
      { id: '1', title: 'Villa For Sale', priceDisplay: '$1M', badges: ['FOR SALE'], images: ['v.jpg'], beds: 4, baths: 3, area: 300, location: 'City', category: 'Buy' },
      { id: '2', title: 'Apartment For Rent', priceDisplay: '$2k', badges: ['FOR RENT'], images: ['a.jpg'], beds: 2, baths: 1, area: 100, location: 'City', category: 'Rent' }
    ]
    vi.mocked(api.fetchFavorites).mockResolvedValue(mockFavorites as any)

    const { fireEvent } = await import('@testing-library/react')
    render(<SavedHomesPage />)
    
    // Check both are there initially
    expect(await screen.findByText('Villa For Sale')).toBeInTheDocument()
    expect(screen.getByText('Apartment For Rent')).toBeInTheDocument()
    
    // Find filter tab
    const rentFilter = screen.getByRole('tab', { name: /rent/i })
    fireEvent.click(rentFilter)
    
    // Now only Apartment should be there
    await waitFor(() => {
      expect(screen.queryByText('Villa For Sale')).not.toBeInTheDocument()
      expect(screen.getByText('Apartment For Rent')).toBeInTheDocument()
    })
  })

  it('sorts properties by price', async () => {
    const mockFavorites = [
      { id: '1', title: 'Expensive House', price: 2000, priceDisplay: '$2000', badges: ['FOR SALE'], images: ['v.jpg'], beds: 4, baths: 3, area: 300, location: 'City', category: 'Buy' },
      { id: '2', title: 'Cheap House', price: 1000, priceDisplay: '$1000', badges: ['FOR SALE'], images: ['a.jpg'], beds: 2, baths: 1, area: 100, location: 'City', category: 'Buy' }
    ]
    vi.mocked(api.fetchFavorites).mockResolvedValue(mockFavorites as any)

    render(<SavedHomesPage />)
    
    // Check initial order (Expensive first)
    let titles = await screen.findAllByRole('heading', { level: 3 })
    expect(titles[0]).toHaveTextContent('Expensive House')
    expect(titles[1]).toHaveTextContent('Cheap House')

    const { fireEvent } = await import('@testing-library/react')
    
    // Change sort to price_asc
    const sortSelect = screen.getByRole('combobox', { name: /sort by/i })
    fireEvent.change(sortSelect, { target: { value: 'price_asc' } })

    // Check new order (Cheap first)
    await waitFor(() => {
      titles = screen.getAllByRole('heading', { level: 3 })
      expect(titles[0]).toHaveTextContent('Cheap House')
      expect(titles[1]).toHaveTextContent('Expensive House')
    })
  })
})
