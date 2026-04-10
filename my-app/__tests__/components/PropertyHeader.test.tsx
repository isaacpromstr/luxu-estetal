import { render, screen } from '@testing-library/react'
import { PropertyHeader } from '@/components/PropertyHeader'
import { describe, it, expect } from 'vitest'

const mockProperty = {
  priceDisplay: '$1,250,000',
  location: {
    address: '1234 Serenity Lane',
    city: 'Palo Alto',
    state: 'CA'
  },
  stats: {
    sqm: 240,
    bedrooms: 4,
    bathrooms: 3,
    garage: 2
  }
}

describe('PropertyHeader', () => {
  it('renders price and address', () => {
    // @ts-ignore
    render(<PropertyHeader property={mockProperty} />)
    expect(screen.getByText('$1,250,000')).toBeInTheDocument()
    expect(screen.getByText(/1234 Serenity Lane/i)).toBeInTheDocument()
  })

  it('renders property stats', () => {
    // @ts-ignore
    render(<PropertyHeader property={mockProperty} />)
    expect(screen.getByText('240')).toBeInTheDocument()
    expect(screen.getByText('4')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('renders schedule a viewing button', () => {
    // @ts-ignore
    render(<PropertyHeader property={{ ...mockProperty, id: '123' }} />)
    const button = screen.getByRole('link', { name: /schedule a viewing/i })
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('href', '/property/123/schedule')
  })
})
