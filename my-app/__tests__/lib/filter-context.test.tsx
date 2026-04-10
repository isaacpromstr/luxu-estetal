import { render, screen, act } from '@testing-library/react'
import { FilterProvider, useFilter } from '../../lib/filter-context'
import { expect, it, describe } from 'vitest'
import React from 'react'

const TestComponent = () => {
  const { 
    state, 
    setQuery, 
    setCategory, 
    setPriceRange, 
    setBeds, 
    setPropertyTypes, 
    setAdvancedFilters,
    resetFilters 
  } = useFilter()
  return (
    <div>
      <div data-testid="query">{state.searchQuery}</div>
      <div data-testid="category">{state.category}</div>
      <div data-testid="price-min">{state.priceRange[0]}</div>
      <div data-testid="price-max">{state.priceRange[1]}</div>
      <div data-testid="beds">{state.beds.join(',')}</div>
      <div data-testid="types">{state.propertyTypes.join(',')}</div>
      <div data-testid="schools">{state.advancedFilters.schools}</div>
      
      <button onClick={() => setQuery('San Francisco')}>Set Query</button>
      <button onClick={() => setCategory('Rent')}>Set Category</button>
      <button onClick={() => setPriceRange([200000, 4000000])}>Set Price</button>
      <button onClick={() => setBeds(['2', '3'])}>Set Beds</button>
      <button onClick={() => setPropertyTypes(['House', 'Villa'])}>Set Types</button>
      <button onClick={() => setAdvancedFilters({ schools: 8 })}>Set Advanced</button>
      <button onClick={resetFilters}>Reset</button>
    </div>
  )
}

describe('FilterContext', () => {
  it('provides default values', () => {
    render(
      <FilterProvider>
        <TestComponent />
      </FilterProvider>
    )
    
    expect(screen.getByTestId('query').textContent).toBe('')
    expect(screen.getByTestId('category').textContent).toBe('All')
    expect(screen.getByTestId('price-min').textContent).toBe('100000')
    expect(screen.getByTestId('price-max').textContent).toBe('5000000')
    expect(screen.getByTestId('beds').textContent).toBe('')
    expect(screen.getByTestId('types').textContent).toBe('')
  })

  it('updates searchQuery', () => {
    render(
      <FilterProvider>
        <TestComponent />
      </FilterProvider>
    )
    
    act(() => {
      screen.getByText('Set Query').click()
    })
    expect(screen.getByTestId('query').textContent).toBe('San Francisco')
  })

  it('updates category', () => {
    render(
      <FilterProvider>
        <TestComponent />
      </FilterProvider>
    )
    
    act(() => {
      screen.getByText('Set Category').click()
    })
    expect(screen.getByTestId('category').textContent).toBe('Rent')
  })

  it('updates priceRange', () => {
    render(
      <FilterProvider>
        <TestComponent />
      </FilterProvider>
    )
    
    act(() => {
      screen.getByText('Set Price').click()
    })
    expect(screen.getByTestId('price-min').textContent).toBe('200000')
    expect(screen.getByTestId('price-max').textContent).toBe('4000000')
  })

  it('updates beds', () => {
    render(
      <FilterProvider>
        <TestComponent />
      </FilterProvider>
    )
    
    act(() => {
      screen.getByText('Set Beds').click()
    })
    expect(screen.getByTestId('beds').textContent).toBe('2,3')
  })

  it('updates propertyTypes', () => {
    render(
      <FilterProvider>
        <TestComponent />
      </FilterProvider>
    )
    
    act(() => {
      screen.getByText('Set Types').click()
    })
    expect(screen.getByTestId('types').textContent).toBe('House,Villa')
  })

  it('updates advancedFilters', () => {
    render(
      <FilterProvider>
        <TestComponent />
      </FilterProvider>
    )
    
    act(() => {
      screen.getByText('Set Advanced').click()
    })
    expect(screen.getByTestId('schools').textContent).toBe('8')
  })

  it('resets filters', () => {
    render(
      <FilterProvider>
        <TestComponent />
      </FilterProvider>
    )
    
    act(() => {
      screen.getByText('Set Query').click()
      screen.getByText('Reset').click()
    })
    
    expect(screen.getByTestId('query').textContent).toBe('')
  })

  it('throws error when used outside of FilterProvider', () => {
    // Suppress console.error for this test as it's expected
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    
    expect(() => render(<TestComponent />)).toThrow('useFilter must be used within a FilterProvider')
    
    spy.mockRestore()
  })
})
