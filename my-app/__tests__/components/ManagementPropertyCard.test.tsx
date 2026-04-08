import { render, screen } from '@testing-library/react'
import { ManagementPropertyCard } from '@/components/ManagementPropertyCard'
import { mockProperties } from '@/data/mock-properties'
import { describe, it, expect } from 'vitest'

const testProperty = mockProperties[0]

describe('ManagementPropertyCard', () => {
  it('renders property basic info', () => {
    render(<ManagementPropertyCard property={testProperty} />)
    expect(screen.getByText(testProperty.title)).toBeInTheDocument()
    expect(screen.getByText(testProperty.priceDisplay)).toBeInTheDocument()
  })

  it('renders management actions like Edit', () => {
    render(<ManagementPropertyCard property={testProperty} />)
    expect(screen.getByRole('button', { name: /Edit/i })).toBeInTheDocument()
  })

  it('renders delete action', () => {
    render(<ManagementPropertyCard property={testProperty} />)
    expect(screen.getByRole('button', { name: /Delete/i })).toBeInTheDocument()
  })

  it('has a link to the edit page', () => {
    render(<ManagementPropertyCard property={testProperty} />)
    const editLink = screen.getByRole('button', { name: /Edit/i })
    expect(editLink).toHaveAttribute('href', `/property/${testProperty.id}/edit`)
  })
})
