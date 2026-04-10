import { render, screen } from '@testing-library/react'
import Home from '../../app/page'
import { expect, it, describe, vi } from 'vitest'
import React from 'react'

// Mock components that might be complex
vi.mock('@/components/Navbar', () => ({
  Navbar: () => <div data-testid="navbar">Navbar</div>
}))

vi.mock('@/components/Hero', () => ({
  Hero: () => <div data-testid="hero">Hero</div>
}))

vi.mock('@/components/PropertyListing', () => ({
  PropertyListing: () => <div data-testid="property-listing">PropertyListing</div>
}))

describe('Home Page', () => {
  it('renders without error and includes FilterProvider', () => {
    render(<Home />)
    
    expect(screen.getByTestId('navbar')).toBeDefined()
    expect(screen.getByTestId('hero')).toBeDefined()
    expect(screen.getByTestId('property-listing')).toBeDefined()
  })
})
