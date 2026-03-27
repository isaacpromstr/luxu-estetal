import { render, screen } from '@testing-library/react'
import { AmenitiesGrid } from '@/components/AmenitiesGrid'
import { describe, it, expect } from 'vitest'
import type { Amenity } from '@/lib/types'

const mockAmenities: Amenity[] = [
  { id: '1', name: 'Pool', icon: 'pool' },
  { id: '2', name: 'Gym', icon: 'gym' },
  { id: '3', name: 'Parking', icon: 'parking' }
]

describe('AmenitiesGrid', () => {
  it('renders all amenities', () => {
    render(<AmenitiesGrid amenities={mockAmenities} />)
    expect(screen.getByText(/Pool/i)).toBeInTheDocument()
    expect(screen.getByText(/Gym/i)).toBeInTheDocument()
    expect(screen.getByText(/Parking/i)).toBeInTheDocument()
  })
})
