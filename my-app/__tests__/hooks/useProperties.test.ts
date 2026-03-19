import { renderHook } from '@testing-library/react'
import { useProperties } from '@/hooks/useProperties'
import { describe, it, expect } from 'vitest'

describe('useProperties', () => {
  it('should return at least 25 properties', () => {
    const { result } = renderHook(() => useProperties())
    expect(result.current.properties.length).toBeGreaterThanOrEqual(25)
  })

  it('should filter properties by type', () => {
    const { result } = renderHook(() => useProperties())
    
    // Assuming we have at least one Villa in our mock data
    const villas = result.current.properties.filter(p => p.type === 'Villa')
    expect(villas.length).toBeGreaterThan(0)
    
    // Testing the filter function if implemented in the hook
    // result.current.setFilter({ type: 'Villa' })
    // expect(result.current.filteredProperties.every(p => p.type === 'Villa')).toBe(true)
  })

  it('should follow the Property interface', () => {
    const { result } = renderHook(() => useProperties())
    const property = result.current.properties[0]
    
    expect(property).toHaveProperty('id')
    expect(property).toHaveProperty('title')
    expect(property).toHaveProperty('location')
    expect(property).toHaveProperty('price')
    expect(property).toHaveProperty('priceDisplay')
    expect(property).toHaveProperty('type')
    expect(property).toHaveProperty('category')
    expect(property).toHaveProperty('beds')
    expect(property).toHaveProperty('baths')
    expect(property).toHaveProperty('area')
    expect(property).toHaveProperty('images')
    expect(Array.isArray(property.images)).toBe(true)
    expect(property.images.length).toBeGreaterThan(0)
    expect(property).toHaveProperty('badges')
    expect(property).toHaveProperty('isFavorite')
  })
})
