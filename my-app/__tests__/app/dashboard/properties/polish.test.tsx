import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import DashboardPage from '@/app/dashboard/properties/page'
import { ManagementPropertyCard } from '@/components/ManagementPropertyCard'
import { mockProperties } from '@/data/mock-properties'
import { supabase } from '@/lib/supabase'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(() => Promise.resolve({ 
        data: { 
          session: { 
            user: { 
              id: 'test-user',
              user_metadata: {
                full_name: 'Test User',
                avatar_url: 'https://example.com/avatar.jpg'
              }
            } 
          } 
        }, 
        error: null 
      })),
      onAuthStateChange: vi.fn(() => ({
        data: { subscription: { unsubscribe: vi.fn() } },
      })),
    },
    channel: vi.fn(() => ({
      on: vi.fn().mockReturnThis(),
      subscribe: vi.fn().mockReturnThis(),
    })),
  },
}))

// Mock next/navigation
vi.mock('next/navigation', () => ({
  usePathname: vi.fn(() => '/dashboard/properties'),
  useRouter: vi.fn(() => ({
    push: vi.fn(),
  })),
}))

// Mocking the API call
vi.mock('@/lib/api', () => ({
  fetchPropertiesByOwner: vi.fn().mockResolvedValue([]),
  fetchUserProfiles: vi.fn(() => Promise.resolve([])),
}))

const testProperty = mockProperties[0]

describe('Dashboard UI Polish and Responsiveness', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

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
    render(<DashboardPage />)
    
    const main = await screen.findByRole('main')
    // Should have px-4 for mobile and px-6 or px-8 for desktop/containers
    expect(main).toHaveClass('px-4')
  })

  it('adjusts the header layout for mobile (stack vertically)', async () => {
    const { fetchPropertiesByOwner } = await import('@/lib/api')
    vi.mocked(fetchPropertiesByOwner).mockResolvedValue(mockProperties as any)

    render(<DashboardPage />)
    
    const heading = await screen.findByRole('heading', { name: /Mis Propiedades/i })
    const headerWrapper = heading.parentElement?.parentElement
    expect(headerWrapper).toHaveClass('flex-col')
    expect(headerWrapper).toHaveClass('md:flex-row')
  })
})
