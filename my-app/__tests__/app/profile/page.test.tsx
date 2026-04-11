import { render, screen } from '@testing-library/react'
import ProfilePage from '../../../app/profile/page'
import { expect, it, describe, vi, beforeEach } from 'vitest'
import React from 'react'
import { useProfile } from '../../../lib/ProfileContext'
import { useRouter } from 'next/navigation'

// Mock dependencies
vi.mock('../../../lib/ProfileContext', () => ({
  useProfile: vi.fn(),
}))

vi.mock('../../../components/Navbar', () => ({
  Navbar: () => <div data-testid="navbar">Navbar</div>
}))

vi.mock('../../../components/ProfileHeader', () => ({
  ProfileHeader: () => <div data-testid="profile-header">ProfileHeader</div>
}))

vi.mock('../../../components/ProfileEditForm', () => ({
  ProfileEditForm: () => <div data-testid="profile-edit-form">ProfileEditForm</div>
}))

vi.mock('../../../components/FavoritePropertiesList', () => ({
  FavoritePropertiesList: () => <div data-testid="favorite-properties-list">FavoritePropertiesList</div>
}))

vi.mock('../../../components/AccountSettings', () => ({
  AccountSettings: () => <div data-testid="account-settings">AccountSettings</div>
}))

vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({
    push: vi.fn(),
  })),
}))

describe('Profile Page', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('renders loading state initially', () => {
    vi.mocked(useProfile).mockReturnValue({
      profile: null,
      loading: true,
      error: null,
      updateProfile: vi.fn(),
      refreshProfile: vi.fn(),
    })

    render(<ProfilePage />)
    expect(screen.getByTestId('loading')).toBeInTheDocument()
  })

  it('redirects to login if not authenticated', async () => {
    const push = vi.fn()
    vi.mocked(useRouter).mockReturnValue({ push } as any)

    vi.mocked(useProfile).mockReturnValue({
      profile: null,
      loading: false,
      error: null,
      updateProfile: vi.fn(),
      refreshProfile: vi.fn(),
    })

    render(<ProfilePage />)
    expect(push).toHaveBeenCalledWith('/login')
  })

  it('renders profile content when authenticated', async () => {
    vi.mocked(useProfile).mockReturnValue({
      profile: { id: '1', full_name: 'Test' } as any,
      loading: false,
      error: null,
      updateProfile: vi.fn(),
      refreshProfile: vi.fn(),
    })

    render(<ProfilePage />)
    expect(screen.getByTestId('navbar')).toBeInTheDocument()
    expect(screen.getByTestId('profile-header')).toBeInTheDocument()
    expect(screen.getByTestId('profile-edit-form')).toBeInTheDocument()
  })
})
