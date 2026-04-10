import { render, screen, waitFor } from '@testing-library/react'
import SavedHomesPage from '@/app/saved/page'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { supabase } from '@/lib/supabase'
import * as api from '@/lib/api'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(),
      onAuthStateChange: vi.fn(() => ({
        data: { subscription: { unsubscribe: vi.fn() } },
      })),
    },
  },
}))

// Mock next/navigation
vi.mock('next/navigation', () => ({
  usePathname: vi.fn(() => '/saved'),
  useRouter: vi.fn(() => ({
    push: vi.fn(),
  })),
}))

// Mock API
vi.mock('@/lib/api', () => ({
  fetchFavorites: vi.fn(),
}))

// Mock components to avoid deep rendering issues if needed
vi.mock('@/components/Navbar', () => ({
  Navbar: () => <div data-testid="navbar" />
}))

describe('SavedHomesPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Default to authenticated for most tests
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: {
        session: {
          user: { id: 'user-123', email: 'test@example.com' }
        } as any
      },
      error: null,
    })
    vi.mocked(api.fetchFavorites).mockResolvedValue([])
  })

  it('renders the "Saved Homes" title', async () => {
    render(<SavedHomesPage />)
    expect(await screen.findByText(/Saved Homes/i)).toBeInTheDocument()
  })

  it('shows restricted message when unauthenticated', async () => {
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: null },
      error: null,
    })

    render(<SavedHomesPage />)
    expect(await screen.findByText(/restringido/i)).toBeInTheDocument()
  })

  it('shows empty state message when there are no favorites', async () => {
    render(<SavedHomesPage />)
    // The specific message from the PRD
    expect(await screen.findByText(/no tienes favoritos/i)).toBeInTheDocument()
  })
})
