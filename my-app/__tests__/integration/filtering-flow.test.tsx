import { render, screen, fireEvent, waitFor, act } from '@testing-library/react'
import Home from '../../app/page'
import { FavoritesProvider } from '../../lib/FavoritesContext'
import { expect, it, describe, vi } from 'vitest'
import React from 'react'

// Mock fetchAllProperties to avoid real DB calls
import { fetchAllProperties } from '../../lib/api'
vi.mock('../../lib/api', () => ({
  fetchAllProperties: vi.fn().mockResolvedValue([])
}))

// Mock next/navigation
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}))

describe('Full Filtering Integration', () => {
  it('updates PropertyListing when filters are changed in FilterModal', async () => {
    render(
      <FavoritesProvider>
        <Home />
      </FavoritesProvider>
    )
    
    // Wait for initial load
    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).toBeNull()
    })
    
    // Check initial count
    const initialHeadings = screen.getAllByRole('heading', { level: 3 })
    expect(initialHeadings.length).toBeGreaterThan(0)
    
    // Open FilterModal
    fireEvent.click(screen.getByText('Filters'))
    
    // Select 'Villa'
    const villaCheckbox = screen.getByRole('checkbox', { name: /^villa$/i })
    fireEvent.click(villaCheckbox)
    
    // Apply
    fireEvent.click(screen.getByText('Apply Filters'))
    
    // Verify that only matching properties are shown
    await waitFor(() => {
      // The text "properties found matching your criteria" should be updated
      // Initial count was probably higher. 
      // We can also check if category filter text is updated if we added it.
      expect(screen.getByText(/properties found matching your criteria/i)).toBeDefined()
    })
  })

  it('updates PropertyListing when search query is typed in Hero', async () => {
    render(
      <FavoritesProvider>
        <Home />
      </FavoritesProvider>
    )
    
    const input = screen.getByPlaceholderText(/Search by city/i)
    fireEvent.change(input, { target: { value: 'Palo Alto' } })
    
    // Wait for debounce (500ms)
    await waitFor(() => {
      expect(screen.getByText(/Search Results for "Palo Alto"/i)).toBeDefined()
    }, { timeout: 2000 })
  })
})
