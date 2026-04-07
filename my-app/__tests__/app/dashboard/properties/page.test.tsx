import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import DashboardPage from '@/app/dashboard/properties/page'

// Mocking the API call
vi.mock('@/lib/api', () => ({
  fetchPropertiesByOwner: vi.fn().mockResolvedValue([]),
}))

const mockProperties = [
  {
    id: '1',
    title: 'Test Property 1',
    priceDisplay: '$1,000,000',
    location: 'Test Location',
    propertyType: 'House',
    category: 'Buy',
    beds: 3,
    baths: 2,
    area: 150,
    images: ['https://test.com/image.jpg'],
    badges: [],
    createdAt: new Date().toISOString(),
  },
]

describe('Property Management Dashboard Page', () => {
  it('renders the "My Properties" heading', async () => {
    // We expect this to fail initially as the page is not implemented
    const Page = await DashboardPage()
    render(Page)
    
    expect(screen.getByRole('heading', { name: /My Properties/i })).toBeInTheDocument()
  })

  it('shows an empty state when no properties are found', async () => {
    const Page = await DashboardPage()
    render(Page)
    
    // This part might fail if the structure isn't there yet
    expect(screen.getByText(/You don't have any properties for sale yet/i)).toBeInTheDocument()
  })

  it('renders a list of properties when data is provided', async () => {
    const { fetchPropertiesByOwner } = await import('@/lib/api')
    vi.mocked(fetchPropertiesByOwner).mockResolvedValue(mockProperties as any)

    const Page = await DashboardPage()
    render(Page)

    expect(screen.getByText('Test Property 1')).toBeInTheDocument()
    expect(screen.getByText('$1,000,000')).toBeInTheDocument()
  })

  it('contains the responsive grid layout classes', async () => {
    const Page = await DashboardPage()
    render(Page)
    
    const grid = screen.getByText('Test Property 1').closest('.grid')
    expect(grid).toHaveClass('grid-cols-1')
    expect(grid).toHaveClass('md:grid-cols-2')
    expect(grid).toHaveClass('lg:grid-cols-3')
  })
})
