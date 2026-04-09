import { render, screen, fireEvent } from '@testing-library/react'
import { PropertyCard, FeaturedPropertyCard } from '@/components/PropertyCard'
import { mockProperties } from '@/data/mock-properties'
import { describe, it, expect, vi, beforeEach } from 'vitest'

const testProperty = mockProperties[0]

// Mock useFavorites hook
const mockToggleFavorite = vi.fn()
const mockIsFavorite = vi.fn(() => false)

vi.mock('@/hooks/useFavorites', () => ({
  useFavorites: () => ({
    toggleFavorite: mockToggleFavorite,
    isFavorite: mockIsFavorite,
  }),
}))

describe('PropertyCard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders property basic info', () => {
    render(<PropertyCard property={testProperty} />)
    expect(screen.getByText(testProperty.title)).toBeInTheDocument()
    
    const locationText = typeof testProperty.location === 'string' 
      ? testProperty.location 
      : `${testProperty.location.address}, ${testProperty.location.city}`
    expect(screen.getByText(locationText)).toBeInTheDocument()
    
    expect(screen.getByText(testProperty.priceDisplay)).toBeInTheDocument()
  })

  it('renders property stats', () => {
    render(<PropertyCard property={testProperty} />)
    expect(screen.getByText(new RegExp(`${testProperty.beds} Beds`))).toBeInTheDocument()
    expect(screen.getByText(new RegExp(`${testProperty.baths} Baths`))).toBeInTheDocument()
    expect(screen.getByText(new RegExp(`${testProperty.area}.*m²`))).toBeInTheDocument()
  })

  it('renders badges', () => {
    render(<PropertyCard property={testProperty} />)
    // Only EXCLUSIVE or NEW ARRIVAL are rendered in the top badges
    testProperty.badges.filter(b => b === 'EXCLUSIVE' || b === 'NEW ARRIVAL').forEach(badge => {
      expect(screen.getByText(badge)).toBeInTheDocument()
    })
  })

  it('toggles favorite status when heart icon is clicked', () => {
    render(<PropertyCard property={testProperty} />)
    const favoriteButton = screen.getByRole('button', { name: /favorite/i })
    fireEvent.click(favoriteButton)
    expect(mockToggleFavorite).toHaveBeenCalledWith(testProperty.id)
  })

  it('shows active heart when property is favorite', () => {
    mockIsFavorite.mockReturnValue(true)
    render(<PropertyCard property={testProperty} />)
    const favoriteButton = screen.getByRole('button', { name: /favorite/i })
    const heartIcon = favoriteButton.querySelector('svg')
    expect(heartIcon).toHaveClass('fill-red-500')
  })
})

describe('FeaturedPropertyCard', () => {
  it('renders property basic info in featured layout', () => {
    render(<FeaturedPropertyCard property={testProperty} />)
    expect(screen.getByText(testProperty.title)).toBeInTheDocument()
    
    const locationText = typeof testProperty.location === 'string' 
      ? testProperty.location 
      : `${testProperty.location.address}, ${testProperty.location.city}`
    
    // Using getAllByText since FeaturedPropertyCard has the location with an emoji
    expect(screen.getByText(new RegExp(locationText))).toBeInTheDocument()
    expect(screen.getByText(testProperty.priceDisplay)).toBeInTheDocument()
  })

  it('toggles favorite status when heart icon is clicked in featured layout', () => {
    render(<FeaturedPropertyCard property={testProperty} />)
    const favoriteButton = screen.getByRole('button', { name: /favorite/i })
    fireEvent.click(favoriteButton)
    expect(mockToggleFavorite).toHaveBeenCalledWith(testProperty.id)
  })
})
