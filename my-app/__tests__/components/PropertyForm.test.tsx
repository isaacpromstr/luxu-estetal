import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { PropertyForm } from '@/components/PropertyForm'
import * as api from '@/lib/api'
import { useRouter } from 'next/navigation'

// Mock next/navigation
vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({
    push: vi.fn(),
    refresh: vi.fn(),
  })),
}))

// Mock API
vi.mock('@/lib/api', () => ({
  createProperty: vi.fn(),
  uploadImages: vi.fn(),
}))

describe('PropertyForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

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

  it('submits the form successfully', async () => {
    const mockPush = vi.fn()
    const mockRefresh = vi.fn()
    vi.mocked(useRouter).mockReturnValue({ push: mockPush, refresh: mockRefresh } as any)
    
    vi.mocked(api.uploadImages).mockResolvedValue(['url1.jpg', 'url2.jpg'])
    vi.mocked(api.createProperty).mockResolvedValue({ id: 'new-property-id' } as any)

    render(<PropertyForm />)

    // Fill Basic Info
    fireEvent.change(screen.getByLabelText(/^Property Title$/i), { target: { value: 'Test Villa' } })
    fireEvent.change(screen.getByLabelText(/^Price \(\$\)$/i), { target: { value: '500000' } })
    fireEvent.change(screen.getByLabelText(/^Area \(m²\)$/i), { target: { value: '200' } })
    fireEvent.change(screen.getByLabelText(/^Description$/i), { target: { value: 'This is a very nice villa with plenty of space and modern amenities for a comfortable lifestyle.' } })

    // Fill Location
    fireEvent.change(screen.getByLabelText(/^Address$/i), { target: { value: '123 Test Rd' } })
    fireEvent.change(screen.getByLabelText(/^City$/i), { target: { value: 'Test City' } })

    // Fill Features
    fireEvent.change(screen.getByLabelText(/^Bedrooms$/i), { target: { value: '3' } })
    fireEvent.change(screen.getByLabelText(/^Bathrooms$/i), { target: { value: '2' } })

    // Select Amenities
    fireEvent.click(screen.getByText(/^Gym$/i))
    fireEvent.click(screen.getByText(/^Pool$/i))

    // Submit
    fireEvent.click(screen.getByText(/Save Property/i))

    await waitFor(() => {
      expect(api.createProperty).toHaveBeenCalledWith(expect.objectContaining({
        title: 'Test Villa',
        price: 500000,
        area: 200,
        description: 'This is a very nice villa with plenty of space and modern amenities for a comfortable lifestyle.',
        location: expect.objectContaining({
          address: '123 Test Rd',
          city: 'Test City',
        }),
        beds: 3,
        baths: 2,
        amenities: expect.arrayContaining([
          expect.objectContaining({ name: 'Gym' }),
          expect.objectContaining({ name: 'Pool' }),
        ])
      }))
    })

    expect(mockPush).toHaveBeenCalledWith('/dashboard/properties')
    expect(mockRefresh).toHaveBeenCalled()
  })

  it('pre-populates the form when a property is provided (Edit Mode)', () => {
    const mockProperty: api.Property = {
      id: '1',
      title: 'Existing Villa',
      price: 750000,
      area: 250,
      description: 'An existing place',
      location: {
        address: '456 Old Rd',
        city: 'Old City',
        state: 'OC'
      },
      propertyType: 'Villa',
      category: 'Buy',
      beds: 4,
      baths: 3,
      images: ['url1.jpg'],
      amenities: [{ id: 'gym', name: 'Gym' }],
      ownerId: 'owner-1',
      createdAt: new Date().toISOString()
    }

    render(<PropertyForm property={mockProperty} />)

    expect(screen.getByLabelText(/^Property Title$/i)).toHaveValue('Existing Villa')
    expect(screen.getByLabelText(/^Price \(\$\)$/i)).toHaveValue(750000)
    expect(screen.getByLabelText(/^Area \(m²\)$/i)).toHaveValue(250)
    expect(screen.getByLabelText(/^Description$/i)).toHaveValue('An existing place')
    expect(screen.getByLabelText(/^Address$/i)).toHaveValue('456 Old Rd')
    expect(screen.getByLabelText(/^City$/i)).toHaveValue('Old City')
    expect(screen.getByLabelText(/^Bedrooms$/i)).toHaveValue(4)
    expect(screen.getByLabelText(/^Bathrooms$/i)).toHaveValue(3)
    
    // Check amenity
    const gymCheckbox = screen.getByRole('checkbox', { name: /^Gym$/i })
    expect(gymCheckbox).toHaveAttribute('aria-checked', 'true')
  })

  it('shows validation errors for required fields', async () => {
    render(<PropertyForm />)
    
    // Submit without filling required fields
    fireEvent.click(screen.getByText(/Save Property/i))

    // Messages should match zod schema
    expect(await screen.findByText(/Title must be at least 5 characters/i)).toBeInTheDocument()
    expect(await screen.findByText(/Price must be at least 1/i)).toBeInTheDocument()
  })

  it('shows validation error for invalid price', async () => {
    render(<PropertyForm />)
    
    fireEvent.change(screen.getByLabelText(/^Property Title$/i), { target: { value: 'Test Villa' } })
    fireEvent.change(screen.getByLabelText(/^Price \(\$\)$/i), { target: { value: '0' } })
    
    fireEvent.click(screen.getByText(/Save Property/i))

    expect(await screen.findByText(/Price must be at least 1/i)).toBeInTheDocument()
  })
})
