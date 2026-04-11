import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ProfileHeader } from '../../components/ProfileHeader'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { UserProfile, useProfile } from '../../lib/ProfileContext'
import { uploadAvatar } from '../../lib/api'
import React from 'react'

// Mock dependencies
vi.mock('../../lib/ProfileContext', () => ({
  useProfile: vi.fn(),
}))

vi.mock('../../lib/api', () => ({
  uploadAvatar: vi.fn(),
}))

const mockProfile: Partial<UserProfile> = {
  id: 'user-123',
  full_name: 'Jane Doe',
  email: 'jane@example.com',
  bio: 'Real estate enthusiast and home buyer.',
  avatar_url: 'https://example.com/avatar.jpg'
}

describe('ProfileHeader', () => {
  const mockUpdateProfile = vi.fn()

  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(useProfile).mockReturnValue({
      profile: mockProfile as UserProfile,
      loading: false,
      error: null,
      updateProfile: mockUpdateProfile,
      refreshProfile: vi.fn(),
    })
  })

  it('renders profile name, email and bio', () => {
    render(<ProfileHeader profile={mockProfile as UserProfile} />)
    expect(screen.getByText(/Jane Doe/i)).toBeInTheDocument()
    expect(screen.getByText(/jane@example\.com/i)).toBeInTheDocument()
    expect(screen.getByText(/Real estate enthusiast/i)).toBeInTheDocument()
  })

  it('renders initials as fallback', () => {
    render(<ProfileHeader profile={mockProfile as UserProfile} />)
    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it('handles avatar upload', async () => {
    vi.mocked(uploadAvatar).mockResolvedValue('https://example.com/new-avatar.jpg')
    
    render(<ProfileHeader profile={mockProfile as UserProfile} />)
    
    const file = new File([''], 'test.png', { type: 'image/png' })
    const input = screen.getByLabelText(/Change avatar/i).nextSibling as HTMLInputElement
    
    fireEvent.change(input, { target: { files: [file] } })
    
    await waitFor(() => {
      expect(uploadAvatar).toHaveBeenCalledWith('user-123', file)
      expect(mockUpdateProfile).toHaveBeenCalledWith({ avatar_url: 'https://example.com/new-avatar.jpg' })
    })
  })

  it('handles avatar upload error', async () => {
    vi.mocked(uploadAvatar).mockRejectedValue(new Error('Upload failed'))
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})
    
    render(<ProfileHeader profile={mockProfile as UserProfile} />)
    
    const file = new File([''], 'test.png', { type: 'image/png' })
    const input = screen.getByLabelText(/Change avatar/i).nextSibling as HTMLInputElement
    
    fireEvent.change(input, { target: { files: [file] } })
    
    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('Failed to upload avatar. Please try again.')
    })
    
    spy.mockRestore()
    alertSpy.mockRestore()
  })
})
