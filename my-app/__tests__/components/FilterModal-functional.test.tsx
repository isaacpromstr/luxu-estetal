import { render, screen, fireEvent, act } from '@testing-library/react'
import { FilterModal } from '../../components/FilterModal'
import { FilterProvider, useFilter } from '../../lib/filter-context'
import { expect, it, describe, vi } from 'vitest'
import React from 'react'

const DisplayContext = () => {
  const { state } = useFilter()
  return (
    <div>
      <div data-testid="ctx-price-min">{state.priceRange[0]}</div>
      <div data-testid="ctx-beds">{state.beds.join(',')}</div>
      <div data-testid="ctx-schools">{state.advancedFilters.schools || 'none'}</div>
    </div>
  )
}

describe('FilterModal Functional', () => {
  it('updates context when filters are applied', async () => {
    render(
      <FilterProvider>
        <DisplayContext />
        <FilterModal />
      </FilterProvider>
    )
    
    // Open modal
    fireEvent.click(screen.getByText('Filters'))
    
    // Change beds
    const bed2 = screen.getByText('2')
    fireEvent.click(bed2)
    
    // Change property type
    const houseCheckbox = screen.getByRole('checkbox', { name: /^House$/i })
    fireEvent.click(houseCheckbox)
    
    // Change amenities
    const poolCheckbox = screen.getByRole('checkbox', { name: /^Pool$/i })
    fireEvent.click(poolCheckbox)
    
    // Change building age
    const newAge = screen.getByText('New Construction')
    fireEvent.click(newAge)
    
    // Apply
    fireEvent.click(screen.getByText('Apply Filters'))
    
    // Verify context updated
    expect(screen.getByTestId('ctx-beds').textContent).toBe('2')
  })

  it('resets filters when reset button is clicked', () => {
    render(
      <FilterProvider>
        <DisplayContext />
        <FilterModal />
      </FilterProvider>
    )
    
    fireEvent.click(screen.getByText('Filters'))
    
    // Set something
    fireEvent.click(screen.getByText('3'))
    
    // Reset
    fireEvent.click(screen.getByText('Reset'))
    
    // Verify context remains default
    expect(screen.getByTestId('ctx-beds').textContent).toBe('')
  })

  it('includes advanced filters UI', () => {
    render(
      <FilterProvider>
        <FilterModal />
      </FilterProvider>
    )
    
    fireEvent.click(screen.getByText('Filters'))
    
    // These should exist in the updated component
    expect(screen.getByText('School Rating')).toBeDefined()
    expect(screen.getByText('Transit Score')).toBeDefined()
    expect(screen.getByText('Amenities')).toBeDefined()
    expect(screen.getByText('Building Age')).toBeDefined()
  })
})
