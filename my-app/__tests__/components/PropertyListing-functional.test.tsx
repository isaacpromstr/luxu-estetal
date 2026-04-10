import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { PropertyListing } from '../../components/PropertyListing'
import { FilterProvider } from '../../lib/filter-context'
import { FavoritesProvider } from '../../lib/FavoritesContext'
import { expect, it, describe, vi } from 'vitest'
import React from 'react'

// Mock useProperties to verify it receives filters
import * as usePropertiesHook from '../../hooks/useProperties'

describe('PropertyListing Functional', () => {
  it('connects to FilterContext and updates category', async () => {
    const usePropertiesSpy = vi.spyOn(usePropertiesHook, 'useProperties')
    
    render(
      <FavoritesProvider>
        <FilterProvider>
          <PropertyListing />
        </FilterProvider>
      </FavoritesProvider>
    )
    
    // Initial call
    expect(usePropertiesSpy).toHaveBeenCalledWith(expect.objectContaining({ category: 'All' }))
    
    // Switch to Rent
    const rentTab = screen.getByRole('tab', { name: 'Rent' })
    fireEvent.click(rentTab)
    
    // Should call useProperties with category: 'Rent'
    expect(usePropertiesSpy).toHaveBeenLastCalledWith(expect.objectContaining({ category: 'Rent' }))
  })
})
