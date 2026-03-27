import { render, screen } from '@testing-library/react'
import { PropertyMap } from '@/components/PropertyMap'
import { describe, it, expect } from 'vitest'
import type { Location } from '@/lib/types'

const mockLocation: Location = {
  address: '123 Test St',
  city: 'Test City',
  state: 'TS',
  coordinates: {
    lat: 40.7128,
    lng: -74.0060
  }
}

describe('PropertyMap', () => {
  it('renders map container and location info', () => {
    render(<PropertyMap location={mockLocation} />)
    expect(screen.getByText(/Location/i)).toBeInTheDocument()
    expect(screen.getByText(/123 Test St/i)).toBeInTheDocument()
  })

  it('renders "View on Map" button', () => {
    render(<PropertyMap location={mockLocation} />)
    expect(screen.getByRole('button', { name: /View on Map/i })).toBeInTheDocument()
  })
})
