import { render, screen } from '@testing-library/react'
import { PropertyCard, FeaturedPropertyCard } from '@/components/PropertyCard'
import { mockProperties } from '@/data/mock-properties'
import { describe, it, expect } from 'vitest'

const testProperty = mockProperties[0] // The Glass Pavilion (Villa, Buy)

describe('PropertyCard', () => {
  it('renders property basic info', () => {
    render(<PropertyCard property={testProperty} />)
    expect(screen.getByText(testProperty.title)).toBeInTheDocument()
    expect(screen.getByText(testProperty.location)).toBeInTheDocument()
    expect(screen.getByText(testProperty.priceDisplay)).toBeInTheDocument()
  })

  it('renders property stats', () => {
    render(<PropertyCard property={testProperty} />)
    expect(screen.getByText(testProperty.beds.toString())).toBeInTheDocument()
    expect(screen.getByText(testProperty.baths.toString())).toBeInTheDocument()
    expect(screen.getByText(`${testProperty.area}m²`)).toBeInTheDocument()
  })

  it('renders badges', () => {
    render(<PropertyCard property={testProperty} />)
    testProperty.badges.forEach(badge => {
      expect(screen.getByText(badge)).toBeInTheDocument()
    })
  })
})

describe('FeaturedPropertyCard', () => {
  it('renders property basic info in featured layout', () => {
    render(<FeaturedPropertyCard property={testProperty} />)
    expect(screen.getByText(testProperty.title)).toBeInTheDocument()
    expect(screen.getByText(testProperty.location)).toBeInTheDocument()
    expect(screen.getByText(testProperty.priceDisplay)).toBeInTheDocument()
  })
})
