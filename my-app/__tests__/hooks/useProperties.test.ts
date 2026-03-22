import { renderHook } from '@testing-library/react'
import { useProperties } from '@/hooks/useProperties'
import { describe, it, expect } from 'vitest'

describe('useProperties', () => {
  it('should return at least 25 properties', () => {
    const { result } = renderHook(() => useProperties())
    expect(result.current.properties.length).toBeGreaterThanOrEqual(25)
  })

  it('should filter properties by propertyType', () => {
    const { result } = renderHook(() => useProperties())

    // Assuming we have at least one Villa in our mock data
    const villas = result.current.properties.filter(p => p.propertyType === 'Villa')
    expect(villas.length).toBeGreaterThan(0)
  })

  it('should follow the Property interface', () => {
    const { result } = renderHook(() => useProperties())
    const property = result.current.properties[0]

    expect(property).toHaveProperty('id')
    expect(property).toHaveProperty('title')
    expect(property).toHaveProperty('location')
    expect(property).toHaveProperty('price')
    expect(property).toHaveProperty('priceDisplay')
    expect(property).toHaveProperty('propertyType')
    expect(property).toHaveProperty('type')
    expect(property).toHaveProperty('category')
    expect(property).toHaveProperty('beds')
    expect(property).toHaveProperty('baths')
    expect(property).toHaveProperty('area')
    expect(property).toHaveProperty('images')
    expect(Array.isArray(property.images)).toBe(true)
    expect(property.images.length).toBeGreaterThan(0)
    expect(property).toHaveProperty('agent')
    expect(property).toHaveProperty('amenities')
    expect(property).toHaveProperty('badges')
    expect(property).toHaveProperty('isFavorite')
  })
})
