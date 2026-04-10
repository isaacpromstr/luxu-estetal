import { render, screen } from '@testing-library/react'
import { PropertyListing } from '@/components/PropertyListing'
import { describe, it, expect, vi } from 'vitest'

// Mock useFavorites hook
vi.mock('@/hooks/useFavorites', () => ({
  useFavorites: () => ({
    toggleFavorite: vi.fn(),
    isFavorite: vi.fn(() => false),
  }),
}))

describe('PropertyListing', () => {
  it('renders Featured Collections section', () => {
    render(<PropertyListing />)
    expect(screen.getByText(/Featured Collections/i)).toBeInTheDocument()
    expect(screen.getByText(/Curated properties for the discerning eye/i)).toBeInTheDocument()
  })

  it('renders New in Market section', () => {
    render(<PropertyListing />)
    expect(screen.getByText(/New in Market/i)).toBeInTheDocument()
    expect(screen.getByText(/Fresh opportunities added this week/i)).toBeInTheDocument()
  })

  it('renders sub-filtering tabs (Buy/Rent)', () => {
    render(<PropertyListing />)
    expect(screen.getByRole('tab', { name: /all/i })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: /buy/i })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: /rent/i })).toBeInTheDocument()
  })

  it('renders "Load more properties" button', () => {
    render(<PropertyListing />)
    expect(screen.getByRole('button', { name: /load more properties/i })).toBeInTheDocument()
  })
})
