import { render, screen } from '@testing-library/react'
import { FavoritePropertiesList } from '../../components/FavoritePropertiesList'
import { mockProperties } from '../../data/mock-properties'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import React from 'react'
import { useFavorites } from '../../hooks/useFavorites'

// Mock useFavorites hook
vi.mock('../../hooks/useFavorites', () => ({
  useFavorites: vi.fn(),
}))

// Mock PropertyCard to avoid complex rendering
vi.mock('../../components/PropertyCard', () => ({
  PropertyCard: ({ property }: any) => <div data-testid="property-card">{property.title}</div>
}))

describe('FavoritePropertiesList', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('renders loading state', () => {
    vi.mocked(useFavorites).mockReturnValue({
      favorites: [],
      loading: true,
      toggleFavorite: vi.fn(),
      isFavorite: vi.fn(),
      refreshFavorites: vi.fn(),
    })

    render(<FavoritePropertiesList />)
    expect(screen.getByTestId('loading-favorites')).toBeInTheDocument()
  })

  it('renders empty state when no favorites', () => {
    vi.mocked(useFavorites).mockReturnValue({
      favorites: [],
      loading: false,
      toggleFavorite: vi.fn(),
      isFavorite: vi.fn(),
      refreshFavorites: vi.fn(),
    })

    render(<FavoritePropertiesList />)
    expect(screen.getByText(/No favorite properties yet/i)).toBeInTheDocument()
  })

  it('renders list of favorite properties', () => {
    const favorites = mockProperties.slice(0, 2)
    vi.mocked(useFavorites).mockReturnValue({
      favorites,
      loading: false,
      toggleFavorite: vi.fn(),
      isFavorite: vi.fn(),
      refreshFavorites: vi.fn(),
    })

    render(<FavoritePropertiesList />)
    const cards = screen.getAllByTestId('property-card')
    expect(cards).toHaveLength(2)
    expect(screen.getByText(favorites[0].title)).toBeInTheDocument()
    expect(screen.getByText(favorites[1].title)).toBeInTheDocument()
  })
})
