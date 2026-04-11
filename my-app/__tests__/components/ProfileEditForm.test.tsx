import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ProfileEditForm } from '../../components/ProfileEditForm'
import { describe, it, expect, vi } from 'vitest'
import { UserProfile } from '../../lib/ProfileContext'
import React from 'react'

const mockProfile: UserProfile = {
  id: 'user-123',
  full_name: 'Jane Doe',
  email: 'jane@example.com',
  bio: 'Initial Bio',
}

describe('ProfileEditForm', () => {
  it('renders initial values correctly', () => {
    render(<ProfileEditForm profile={mockProfile} onSave={vi.fn()} />)
    
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('Jane Doe')
    expect(screen.getByLabelText(/Bio/i)).toHaveValue('Initial Bio')
    expect(screen.getByLabelText(/Email/i)).toHaveValue('jane@example.com')
  })

  it('calls onSave with updated values when submitted', async () => {
    const onSave = vi.fn().mockResolvedValue({ error: null })
    render(<ProfileEditForm profile={mockProfile} onSave={onSave} />)
    
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Jane Updated' } })
    fireEvent.change(screen.getByLabelText(/Bio/i), { target: { value: 'Updated Bio' } })
    
    // In our implementation we'll use a submit button
    fireEvent.click(screen.getByRole('button', { name: /Save Changes/i }))
    
    await waitFor(() => {
      expect(onSave).toHaveBeenCalledWith({
        full_name: 'Jane Updated',
        bio: 'Updated Bio',
        email: 'jane@example.com'
      })
    })
  })

  it('shows validation errors for invalid input', async () => {
    render(<ProfileEditForm profile={mockProfile} onSave={vi.fn()} />)
    
    // Empty full name
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: '' } })
    fireEvent.click(screen.getByRole('button', { name: /Save Changes/i }))
    
    expect(await screen.findByText(/Full name must be at least 2 characters/i)).toBeInTheDocument()
  })
})
