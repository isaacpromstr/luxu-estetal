import { render, screen, fireEvent } from '@testing-library/react'
import { PropertyDescription } from '@/components/PropertyDescription'
import { describe, it, expect } from 'vitest'

const longDescription = 'Paragraph 1.\n\nParagraph 2.\n\nParagraph 3.\n\nParagraph 4.'

describe('PropertyDescription', () => {
  it('renders the description', () => {
    render(<PropertyDescription description={longDescription} />)
    expect(screen.getByText(/Paragraph 1/)).toBeInTheDocument()
  })

  it('toggles description on "Read more" click', () => {
    render(<PropertyDescription description={longDescription} />)
    const readMoreBtn = screen.getByText(/Read more/i)
    
    // Check if it's truncated or something?
    // Implementation dependent.
    // For now, let's just ensure the button exists and can be clicked.
    fireEvent.click(readMoreBtn)
    expect(screen.getByText(/Read less/i)).toBeInTheDocument()
  })
})
