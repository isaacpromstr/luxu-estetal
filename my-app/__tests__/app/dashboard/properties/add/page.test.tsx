import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import AddPropertyPage from '@/app/dashboard/properties/add/page'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(),
    },
  },
}))

describe('Add Property Page', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('renders the "Add New Property" heading for authenticated users', async () => {
    const { supabase } = await import('@/lib/supabase')
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: { id: 'test-user' } } as any },
      error: null,
    })

    const Page = await AddPropertyPage()
    render(Page)
    
    expect(screen.getByRole('heading', { name: /Add New Property/i })).toBeInTheDocument()
  })

  it('renders unauthorized message if user is not authenticated', async () => {
    const { supabase } = await import('@/lib/supabase')
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: null },
      error: null,
    })

    const Page = await AddPropertyPage()
    render(Page)
    
    expect(screen.getByText(/You must be logged in to access this page/i)).toBeInTheDocument()
  })

  it('renders the property form container', async () => {
    const { supabase } = await import('@/lib/supabase')
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: { id: 'test-user' } } as any },
      error: null,
    })

    const Page = await AddPropertyPage()
    render(Page)
    
    // We expect to find a main section or a container for the form
    expect(screen.getByRole('main')).toBeInTheDocument()
  })
})
