import { render, screen } from '@testing-library/react'
import { Hero } from '@/components/Hero'
import { FilterProvider } from '@/lib/filter-context'
import { describe, it, expect } from 'vitest'
import React from 'react'

describe('Hero', () => {
  it('renders the main headline', () => {
    render(
      <FilterProvider>
        <Hero />
      </FilterProvider>
    )
    expect(screen.getByText(/Find your/i)).toBeInTheDocument()
    expect(screen.getByText(/sanctuary/i)).toBeInTheDocument()
  })

  it('renders the search bar with input and button', () => {
    render(
      <FilterProvider>
        <Hero />
      </FilterProvider>
    )
    expect(screen.getByPlaceholderText(/search by city, neighborhood, or address/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument()
  })

  it('renders category quick-filters', () => {
    render(
      <FilterProvider>
        <Hero />
      </FilterProvider>
    )
    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'House' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Apartment' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Villa' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Penthouse' })).toBeInTheDocument()
  })

  it('renders the advanced filters button', () => {
    render(
      <FilterProvider>
        <Hero />
      </FilterProvider>
    )
    expect(screen.getAllByRole('button', { name: /filters/i }).length).toBeGreaterThanOrEqual(1)
  })
})
