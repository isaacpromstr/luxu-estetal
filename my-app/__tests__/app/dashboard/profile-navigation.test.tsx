import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import DashboardPage from '../../../app/dashboard/properties/page'
import React from 'react'

// Mock Supabase
vi.mock('../../../lib/supabase', () => ({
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
vi.mock('../../../lib/api', () => ({
  fetchPropertiesByOwner: vi.fn().mockResolvedValue([]),
  fetchUserProfiles: vi.fn(() => Promise.resolve([])),
}))

describe('Dashboard Profile Navigation', () => {
  it('renders "Ver Perfil" link', async () => {
    render(<DashboardPage />)
    const profileLink = await screen.findByRole('link', { name: /Ver Perfil/i })
    expect(profileLink).toBeInTheDocument()
    expect(profileLink.getAttribute('href')).toBe('/profile')
  })
})
