import { render, screen, fireEvent } from '@testing-library/react'
import LoginPage from '@/app/login/page'
import { describe, it, expect, vi } from 'vitest'
import { supabase } from '@/lib/supabase'

// Mock the supabase client
vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      signInWithOAuth: vi.fn(),
    },
  },
}))

describe('LoginPage', () => {
  it('renders the login page heading', () => {
    render(<LoginPage />)
    expect(screen.getByText(/Welcome Back/i)).toBeInTheDocument()
    expect(screen.getByText(/Sign in to manage your properties and saved homes/i)).toBeInTheDocument()
  })

  it('renders Google and GitHub sign in buttons', () => {
    render(<LoginPage />)
    expect(screen.getByRole('button', { name: /continue with google/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /continue with github/i })).toBeInTheDocument()
  })

  it('calls signInWithOAuth with google when Google button is clicked', () => {
    render(<LoginPage />)
    const googleButton = screen.getByRole('button', { name: /continue with google/i })
    fireEvent.click(googleButton)
    expect(supabase.auth.signInWithOAuth).toHaveBeenCalledWith({
      provider: 'google',
      options: {
        redirectTo: expect.stringContaining('/'),
      },
    })
  })

  it('calls signInWithOAuth with github when GitHub button is clicked', () => {
    render(<LoginPage />)
    const githubButton = screen.getByRole('button', { name: /continue with github/i })
    fireEvent.click(githubButton)
    expect(supabase.auth.signInWithOAuth).toHaveBeenCalledWith({
      provider: 'github',
      options: {
        redirectTo: expect.stringContaining('/'),
      },
    })
  })

  it('renders a footer with back to home link', () => {
    render(<LoginPage />)
    const backLink = screen.getByRole('link', { name: /back to home/i })
    expect(backLink).toBeInTheDocument()
    expect(backLink).toHaveAttribute('href', '/')
  })
})
