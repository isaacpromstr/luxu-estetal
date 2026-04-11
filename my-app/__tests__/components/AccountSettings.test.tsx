import { render, screen, act } from '@testing-library/react'
import { AccountSettings } from '../../components/AccountSettings'
import { describe, it, expect } from 'vitest'
import React from 'react'

describe('AccountSettings', () => {
  it('renders security and notifications tabs', () => {
    render(<AccountSettings />)
    // Find tab triggers specifically
    expect(screen.getByRole('tab', { name: /Security/i })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: /Notifications/i })).toBeInTheDocument()
  })

  it('renders password update section in security tab', () => {
    render(<AccountSettings />)
    // Check for the heading in the security panel
    expect(screen.getByRole('heading', { name: /Password/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Update Password/i })).toBeInTheDocument()
  })

  it('renders notification options in notifications tab', async () => {
    render(<AccountSettings />)
    
    // Click notifications tab wrapped in act
    await act(async () => {
      screen.getByRole('tab', { name: /Notifications/i }).click()
    })
    
    expect(screen.getByText(/Email Notifications/i)).toBeInTheDocument()
    expect(screen.getByText(/New property alerts/i)).toBeInTheDocument()
  })
})
