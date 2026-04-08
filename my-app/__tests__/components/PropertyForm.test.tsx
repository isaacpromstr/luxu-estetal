import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { PropertyForm } from '@/components/PropertyForm'

describe('PropertyForm', () => {
  it('renders all basic info fields', () => {
    render(<PropertyForm />)
    
    expect(screen.getByLabelText(/^Property Title$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^Price \(\$\)$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^Area \(m²\)$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^Description$/i)).toBeInTheDocument()
  })

  it('renders placeholders for basic info fields', () => {
    render(<PropertyForm />)
    
    expect(screen.getByPlaceholderText(/Enter property title/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/e.g. 500000/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/e.g. 150/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Describe your property/i)).toBeInTheDocument()
  })

  it('renders location and categorization fields', () => {
    render(<PropertyForm />)
    
    expect(screen.getByLabelText(/^Address$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^City$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^Property Type$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/^Category$/i)).toBeInTheDocument()
  })

  it('renders placeholders for location fields', () => {
    render(<PropertyForm />)
    
    expect(screen.getByPlaceholderText(/Enter full address/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/e.g. New York/i)).toBeInTheDocument()
  })

  it('renders all amenity checkboxes', () => {
    render(<PropertyForm />)
    
    const amenities = [
      'Gym', 'Pool', 'Spa', 'Parking', 'Backyard', 
      'Play Area', 'Smart Home', 'High-Speed Internet', 
      'Heating', 'AC', 'Security System'
    ]
    
    amenities.forEach(amenity => {
      // Use getByText for the label since shadcn Checkbox might have complex label association
      expect(screen.getByText(new RegExp(`^${amenity}$`, 'i'))).toBeInTheDocument()
    })
  })

  it('renders image upload section', () => {
    render(<PropertyForm />)
    
    expect(screen.getByText(/Property Images/i)).toBeInTheDocument()
    expect(screen.getByText(/Upload Images/i)).toBeInTheDocument()
    expect(screen.getByText(/JPG, PNG or WebP up to 5MB/i)).toBeInTheDocument()
  })
})
