import { render, screen, fireEvent, act } from '@testing-library/react'
import { Hero } from '../../components/Hero'
import { FilterProvider, useFilter } from '../../lib/filter-context'
import { expect, it, describe, vi } from 'vitest'
import React from 'react'

// Mock FilterModal to simplify
vi.mock('../FilterModal', () => ({
  FilterModal: () => <div data-testid="filter-modal">FilterModal</div>
}))

const DisplayContext = () => {
  const { state } = useFilter()
  return (
    <div>
      <div data-testid="ctx-query">{state.searchQuery}</div>
      <div data-testid="ctx-types">{state.propertyTypes.join(',')}</div>
    </div>
  )
}

describe('Hero Functional', () => {
  it('updates searchQuery in context when search is performed', async () => {
    vi.useFakeTimers()
    render(
      <FilterProvider>
        <DisplayContext />
        <Hero />
      </FilterProvider>
    )
    
    const input = screen.getByPlaceholderText(/Search by city/i)
    fireEvent.change(input, { target: { value: 'New York' } })
    
    // Should not update immediately due to debounce (if implemented)
    // For now, let's assume we want debounce
    
    act(() => {
      vi.runAllTimers()
    })
    
    // This will fail initially because Hero is not connected
    expect(screen.getByTestId('ctx-query').textContent).toBe('New York')
    vi.useRealTimers()
  })

  it('updates propertyTypes in context when category button is clicked', () => {
    render(
      <FilterProvider>
        <DisplayContext />
        <Hero />
      </FilterProvider>
    )
    
    const villaButton = screen.getByText('Villa')
    fireEvent.click(villaButton)
    
    // This will fail initially because Hero is not connected
    expect(screen.getByTestId('ctx-types').textContent).toBe('Villa')
  })
})
