import { render, screen } from '@testing-library/react'
import { AgentCard } from '@/components/AgentCard'
import { describe, it, expect } from 'vitest'
import type { Agent } from '@/lib/types'

const mockAgent: Agent = {
  id: '1',
  name: 'John Doe',
  avatarUrl: '/images/avatar.jpg',
  rating: 4.8,
  isTopRated: true
}

describe('AgentCard', () => {
  it('renders agent name and rating', () => {
    render(<AgentCard agent={mockAgent} />)
    expect(screen.getByText(/John Doe/i)).toBeInTheDocument()
    expect(screen.getByText(/4\.8/)).toBeInTheDocument()
  })

  it('renders "Top Rated Agent" badge when applicable', () => {
    render(<AgentCard agent={mockAgent} />)
    expect(screen.getByText(/Top Rated Agent/i)).toBeInTheDocument()
  })

  it('renders action buttons', () => {
    render(<AgentCard agent={mockAgent} />)
    expect(screen.getByRole('button', { name: /Schedule Visit/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Contact Agent/i })).toBeInTheDocument()
  })
})
