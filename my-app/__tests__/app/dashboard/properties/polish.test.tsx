import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import DashboardPage from '@/app/dashboard/properties/page'
import { ManagementPropertyCard } from '@/components/ManagementPropertyCard'
import { mockProperties } from '@/data/mock-properties'

// Mocking the API call
vi.mock('@/lib/api', () => ({
  fetchPropertiesByOwner: vi.fn().mockResolvedValue([]),
}))

const testProperty = mockProperties[0]

describe('Dashboard UI Polish and Responsiveness', () => {
  it('has accessible touch targets for action buttons (h-11 or similar on mobile)', async () => {
    render(<ManagementPropertyCard property={testProperty} />)
    const editButton = screen.getByRole('button', { name: /Edit/i })
    const deleteButton = screen.getByRole('button', { name: /Delete/i })
    
    // Check if the buttons have the h-11 class (44px height)
    expect(editButton).toHaveClass('md:h-9')
    expect(editButton).toHaveClass('h-11')
    
    expect(deleteButton).toHaveClass('md:h-9')
    expect(deleteButton).toHaveClass('h-11')
  })

  it('uses appropriate container padding for mobile and desktop', async () => {
    const Page = await DashboardPage()
    render(Page)
    
    const main = screen.getByRole('main')
    // Should have px-4 for mobile and px-6 or px-8 for desktop/containers
    expect(main).toHaveClass('px-4')
  })

  it('adjusts the header layout for mobile (stack vertically)', async () => {
    const Page = await DashboardPage()
    render(Page)
    
    const headerWrapper = screen.getByRole('heading', { name: /My Properties/i }).parentElement?.parentElement
    expect(headerWrapper).toHaveClass('flex-col')
    expect(headerWrapper).toHaveClass('md:flex-row')
  })
})
