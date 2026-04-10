import { render, screen } from '@testing-library/react'
import PropertyDetailsPage from '@/app/property/[id]/page'
import { describe, it, expect, vi } from 'vitest'
import { mockProperties } from '@/data/mock-properties'

// Mocking next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND')
  }),
}))

// Mocking useProperties hook if needed
vi.mock('@/hooks/useProperties', () => ({
  useProperties: () => ({
    getPropertyById: (id: string) => mockProperties.find(p => p.id === id),
  })
}))

describe('PropertyDetailsPage', () => {
  it('renders property details correctly', async () => {
    // Correct params type for Next.js 15+
    const params = Promise.resolve({ id: '550e8400-e29b-41d4-a716-446655440001' })

    // @ts-ignore - Next.js page components as server components
    const page = await PropertyDetailsPage({ params })
    render(page)

    expect(screen.getByText(/Modern Luxury Home/i)).toBeDefined()
    expect(screen.getAllByText(/Palo Alto/i).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('$1,250,000')).toBeDefined()
    expect(screen.getByText('Villa')).toBeDefined()
    expect(screen.getByText('4')).toBeDefined()
    expect(screen.getAllByText(/bedrooms/i).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('3')).toBeDefined()
    expect(screen.getAllByText(/bathrooms/i).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('240')).toBeDefined()
    expect(screen.getAllByText(/sqft area/i).length).toBeGreaterThanOrEqual(1)
  })

  it('renders "Property not found" (calls notFound)', async () => {
    const params = Promise.resolve({ id: 'non-existent-uuid-format' })
    const { notFound } = await import('next/navigation')

    // @ts-ignore
    await expect(PropertyDetailsPage({ params })).rejects.toThrow('NEXT_NOT_FOUND')
    expect(notFound).toHaveBeenCalled()
  })

  it('renders a gallery with all property images', async () => {
    const params = Promise.resolve({ id: '550e8400-e29b-41d4-a716-446655440001' })

    // @ts-ignore
    const page = await PropertyDetailsPage({ params })
    render(page)

    // Check if images are rendered (by alt text or count)
    const images = screen.getAllByRole('img')
    // Property 1 now has 5 images in my update
    expect(images.length).toBeGreaterThanOrEqual(5)
  })
})

