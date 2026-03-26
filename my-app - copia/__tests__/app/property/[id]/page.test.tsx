import { render, screen } from '@testing-library/react'
import PropertyDetailsPage from '@/app/property/[id]/page'
import { describe, it, expect, vi } from 'vitest'
import { mockProperties } from '@/data/mock-properties'

// Mocking useProperties hook if needed
vi.mock('@/hooks/useProperties', () => ({
  useProperties: () => ({
    getPropertyById: (id: string) => mockProperties.find(p => p.id === id),
  })
}))

describe('PropertyDetailsPage', () => {
  it('renders property details correctly', async () => {
    // Correct params type for Next.js 15+
    const params = Promise.resolve({ id: '1' })
    
    // @ts-ignore - Next.js page components as server components
    const page = await PropertyDetailsPage({ params })
    render(page)

    expect(screen.getByText('The Glass Pavilion')).toBeDefined()
    expect(screen.getAllByText(/beverly hills, california/i).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('$5,250,000')).toBeDefined()
    expect(screen.getByText('Villa')).toBeDefined()
    expect(screen.getByText('5')).toBeDefined()
    expect(screen.getAllByText(/bedrooms/i).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('4.5')).toBeDefined()
    expect(screen.getAllByText(/bathrooms/i).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('4200')).toBeDefined()
    expect(screen.getAllByText(/sqft area/i).length).toBeGreaterThanOrEqual(1)
  })

  it('renders "Property not found" for non-existent ID', async () => {
    const params = Promise.resolve({ id: '999' })
    
    // @ts-ignore
    const page = await PropertyDetailsPage({ params })
    render(page)

    expect(screen.getByText(/property not found/i)).toBeDefined()
  })

  it('renders a gallery with all property images', async () => {
    const params = Promise.resolve({ id: '1' })
    
    // @ts-ignore
    const page = await PropertyDetailsPage({ params })
    render(page)

    // Check if images are rendered (by alt text or count)
    const images = screen.getAllByRole('img')
    // We expect at least the 2 images from mockProperty id: '1'
    expect(images.length).toBeGreaterThanOrEqual(2)
  })
})
