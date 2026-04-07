import { render, screen } from '@testing-library/react'
import { Navbar } from '@/components/Navbar'
import { describe, it, expect } from 'vitest'

describe('Navbar', () => {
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

  it('renders action icons/buttons', () => {
    render(<Navbar />)
    // Using aria-labels for icons or searching by role
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /notifications/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /profile/i })).toBeInTheDocument()
  })
})
