import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { PropertyForm } from '@/components/PropertyForm'

describe('PropertyForm', () => {
  it('renders all basic info fields', () => {
    render(<PropertyForm />)
    
    expect(screen.getByLabelText(/Property Title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Price/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Area/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Description/i)).toBeInTheDocument()
  })

  it('renders placeholders for basic info fields', () => {
    render(<PropertyForm />)
    
    expect(screen.getByPlaceholderText(/Enter property title/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/e.g. 500000/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/e.g. 150/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Describe your property/i)).toBeInTheDocument()
  })
})
