import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import DashboardPage from '@/app/dashboard/properties/page'

// Mocking the API call
vi.mock('@/lib/api', () => ({
  fetchPropertiesByOwner: vi.fn().mockResolvedValue([]),
}))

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
})
