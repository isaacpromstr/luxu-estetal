import { renderHook, waitFor } from '@testing-library/react'
import { useProperties } from '../../hooks/useProperties'
import { FilterState } from '../../lib/filter-context'
import { expect, it, describe, vi } from 'vitest'
import { fetchAllProperties } from '../../lib/api'

vi.mock('../../lib/api', () => ({
  fetchAllProperties: vi.fn()
}))

describe('useProperties filtering', () => {
  const initialFilters: FilterState = {
    searchQuery: '',
    category: 'All',
    priceRange: [0, 10000000],
    beds: [],
    propertyTypes: [],
    advancedFilters: {
      amenities: [],
    },
  }

  it('loads properties from API on mount', async () => {
    const mockData = [{ id: '1', title: 'Test Property', price: 100, amenities: [] }]
    vi.mocked(fetchAllProperties).mockResolvedValue(mockData as any)
    
    const { result } = renderHook(() => useProperties())
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    expect(result.current.allProperties).toEqual(mockData)
  })

  it('handles API error by using mocks', async () => {
    vi.mocked(fetchAllProperties).mockRejectedValue(new Error('API Error'))
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    
    const { result } = renderHook(() => useProperties())
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    
    expect(result.current.allProperties.length).toBeGreaterThan(0) // mocks
    consoleSpy.mockRestore()
  })

  it('filters by searchQuery', () => {
    const filters = { ...initialFilters, searchQuery: 'Palo Alto' }
    const { result } = renderHook(() => useProperties(filters))
    
    // Modern Luxury Home in Palo Alto should be there
    expect(result.current.properties.every(p => 
      p.title.includes('Palo Alto') || 
      (typeof p.location === 'object' && p.location.city.includes('Palo Alto'))
    )).toBe(true)
    expect(result.current.properties.length).toBeGreaterThan(0)
  })

  it('filters by priceRange', () => {
    const filters = { ...initialFilters, priceRange: [0, 500000] }
    const { result } = renderHook(() => useProperties(filters))
    
    expect(result.current.properties.every(p => p.price <= 500000)).toBe(true)
  })

  it('filters by propertyTypes', () => {
    const filters = { ...initialFilters, propertyTypes: ['Villa'] }
    const { result } = renderHook(() => useProperties(filters))
    
    expect(result.current.properties.every(p => p.propertyType === 'Villa')).toBe(true)
  })

  it('filters by beds', () => {
    // 5+ beds should include beds >= 5
    const filters = { ...initialFilters, beds: ['5+'] }
    const { result } = renderHook(() => useProperties(filters))
    
    expect(result.current.properties.every(p => p.beds >= 5)).toBe(true)
  })

  it('filters by advanced transit score', () => {
    const filters = { ...initialFilters, advancedFilters: { ...initialFilters.advancedFilters, transitScore: 80 } }
    const { result } = renderHook(() => useProperties(filters))
    
    expect(result.current.properties.every(p => (p.transitScore || 0) >= 80)).toBe(true)
  })

  it('filters by amenities', () => {
    const filters = { ...initialFilters, advancedFilters: { ...initialFilters.advancedFilters, amenities: ['Pool', 'Gym'] } }
    const { result } = renderHook(() => useProperties(filters))
    
    expect(result.current.properties.every(p => {
      const names = p.amenities.map(a => a.name)
      return names.includes('Pool') && names.includes('Gym')
    })).toBe(true)
  })

  it('filters by building age (new)', () => {
    const filters = { ...initialFilters, advancedFilters: { ...initialFilters.advancedFilters, buildingAge: 'new' } }
    const { result } = renderHook(() => useProperties(filters))
    
    expect(result.current.properties.every(p => p.isNew)).toBe(true)
  })

  it('returns a property by id', () => {
    const { result } = renderHook(() => useProperties())
    const id = result.current.properties[0].id
    const property = result.current.getPropertyById(id)
    expect(property?.id).toBe(id)
  })

  it('returns empty list if no matches', () => {
    const filters = { ...initialFilters, priceRange: [0, 1] }
    const { result } = renderHook(() => useProperties(filters))
    expect(result.current.properties.length).toBe(0)
  })
})
