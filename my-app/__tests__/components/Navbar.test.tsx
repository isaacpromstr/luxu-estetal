import { render, screen } from '@testing-library/react'
import { Navbar } from '@/components/Navbar'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { supabase } from '@/lib/supabase'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(),
      signOut: vi.fn(),
      onAuthStateChange: vi.fn(() => ({
        data: { subscription: { unsubscribe: vi.fn() } },
      })),
    },
    channel: vi.fn(() => ({
      on: vi.fn().mockReturnThis(),
      subscribe: vi.fn().mockReturnThis(),
    })),
    removeChannel: vi.fn(),
  },
}))

// Mock next/navigation
vi.mock('next/navigation', () => ({
  usePathname: vi.fn(() => '/'),
  useRouter: vi.fn(() => ({
    push: vi.fn(),
  })),
}))

// Mock API
vi.mock('@/lib/api', () => ({
  fetchUserProfiles: vi.fn(() => Promise.resolve([])),
}))

describe('Navbar', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Default to unauthenticated
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: null },
      error: null,
    })
    vi.mocked(supabase.auth.signOut).mockResolvedValue({ error: null })
  })

  it('renders the brand logo', () => {
    render(<Navbar />)
    expect(screen.getByText(/LuxeEstate/i)).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    render(<Navbar />)
    expect(screen.getByText(/Buy/i)).toBeInTheDocument()
    expect(screen.getByText(/Rent/i)).toBeInTheDocument()
    expect(screen.getByText(/Sell/i)).toBeInTheDocument()
    expect(screen.getByText(/Saved Homes/i)).toBeInTheDocument()
    expect(screen.getByText(/My Properties/i)).toBeInTheDocument()
  })

  it('renders sign in button when unauthenticated', async () => {
    render(<Navbar />)
    // Wait for auth check
    const signInLink = await screen.findByRole('link', { name: /sign in/i })
    expect(signInLink).toBeInTheDocument()
    expect(signInLink).toHaveAttribute('href', '/login')
  })

  it('renders user avatar when authenticated', async () => {
    // Mock authenticated session
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: {
        session: {
          user: {
            id: 'user-123',
            email: 'test@example.com',
            user_metadata: {
              full_name: 'Test User',
              avatar_url: 'https://example.com/avatar.jpg'
            }
          }
        } as any
      },
      error: null,
    })

    render(<Navbar />)
    
    // Check for profile button/avatar
    const profileButton = await screen.findByRole('button', { name: /Profile/i })
    expect(profileButton).toBeInTheDocument()
  })

  it('calls signOut when logout button is clicked', async () => {
    // Mock authenticated session
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: {
        session: {
          user: {
            id: 'user-123',
            email: 'test@example.com',
            user_metadata: {
              full_name: 'Test User',
              avatar_url: 'https://example.com/avatar.jpg'
            }
          }
        } as any
      },
      error: null,
    })

    const { fireEvent } = await import('@testing-library/react')
    render(<Navbar />)
    
    // Find logout button - it might be inside a dropdown, but for now I'll assume it's visible or findable
    const logoutButton = await screen.findByRole('button', { name: /Logout/i })
    fireEvent.click(logoutButton)
    
    expect(supabase.auth.signOut).toHaveBeenCalled()
  })
})
