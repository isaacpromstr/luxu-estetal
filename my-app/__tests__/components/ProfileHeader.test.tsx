import { render, screen } from '@testing-library/react'
import { ProfileHeader } from '../../components/ProfileHeader'
import { describe, it, expect } from 'vitest'
import { UserProfile } from '../../lib/ProfileContext'
import React from 'react'

const mockProfile: Partial<UserProfile> = {
  full_name: 'Jane Doe',
  email: 'jane@example.com',
  bio: 'Real estate enthusiast and home buyer.',
  avatar_url: 'https://example.com/avatar.jpg'
}

describe('ProfileHeader', () => {
  it('renders profile name, email and bio', () => {
    render(<ProfileHeader profile={mockProfile as UserProfile} />)
    expect(screen.getByText(/Jane Doe/i)).toBeInTheDocument()
    expect(screen.getByText(/jane@example\.com/i)).toBeInTheDocument()
    expect(screen.getByText(/Real estate enthusiast/i)).toBeInTheDocument()
  })

  it('renders initials as fallback', () => {
    render(<ProfileHeader profile={mockProfile as UserProfile} />)
    // Even if image is provided, Base UI might show fallback initially in jsdom
    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it('renders correctly with missing name', () => {
    const noNameProfile = { ...mockProfile, full_name: undefined }
    render(<ProfileHeader profile={noNameProfile as UserProfile} />)
    expect(screen.getByText(/User Profile/i)).toBeInTheDocument()
    expect(screen.getByText('U')).toBeInTheDocument()
  })
})
