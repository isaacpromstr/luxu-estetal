import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import AddPropertyPage from '@/app/dashboard/properties/add/page'
import { supabase } from '@/lib/supabase'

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
  usePathname: vi.fn(() => '/dashboard/properties/add'),
  useRouter: vi.fn(() => ({
    push: vi.fn(),
  })),
}))

// Mock components
vi.mock('@/components/Navbar', () => ({
  Navbar: () => <div data-testid="navbar" />,
}))
vi.mock('@/components/PropertyForm', () => ({
  PropertyForm: () => <div data-testid="property-form" />,
}))

describe('Add Property Page', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the "Añadir Nueva Propiedad" heading for authenticated users', async () => {
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: { id: 'test-user' } } as any },
      error: null,
    })

    render(<AddPropertyPage />)
    
    expect(await screen.findByRole('heading', { name: /Añadir Nueva Propiedad/i })).toBeInTheDocument()
  })

  it('renders unauthorized message if user is not authenticated', async () => {
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: null },
      error: null,
    })

    render(<AddPropertyPage />)
    
    expect(await screen.findByText(/Debes iniciar sesión para poder añadir nuevas propiedades/i)).toBeInTheDocument()
  })

  it('renders the property form container', async () => {
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: { id: 'test-user' } } as any },
      error: null,
    })

    render(<AddPropertyPage />)
    
    expect(await screen.findByTestId('property-form')).toBeInTheDocument()
  })
})
