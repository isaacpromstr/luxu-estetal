import { render, screen, act, waitFor } from '@testing-library/react'
import { ProfileProvider, useProfile } from '../../lib/ProfileContext'
import { expect, it, describe, vi, beforeEach } from 'vitest'
import React from 'react'
import { supabase } from '../../lib/supabase'

// Mock Supabase
vi.mock('../../lib/supabase', () => ({
  supabase: {
    auth: {
      getUser: vi.fn(),
      updateUser: vi.fn(),
      onAuthStateChange: vi.fn(() => ({
        data: { subscription: { unsubscribe: vi.fn() } },
      })),
    },
  },
}))

const TestComponent = () => {
  const { profile, loading, updateProfile } = useProfile()
  
  if (loading) return <div data-testid="loading">Loading...</div>
  if (!profile) return <div data-testid="no-profile">No Profile</div>
  
  return (
    <div>
      <div data-testid="name">{profile.full_name}</div>
      <div data-testid="email">{profile.email}</div>
      <div data-testid="bio">{profile.bio}</div>
      <button onClick={() => updateProfile({ full_name: 'Updated Name', bio: 'Updated Bio' })}>Update Profile</button>
    </div>
  )
}

describe('ProfileContext', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(supabase.auth.onAuthStateChange).mockReturnValue({
      data: { subscription: { unsubscribe: vi.fn() } },
    } as any)
  })

  it('provides initial profile data from supabase', async () => {
    const mockUser = {
      id: 'user-123',
      email: 'test@example.com',
      user_metadata: {
        full_name: 'Test User',
        bio: 'Test Bio',
        avatar_url: 'https://example.com/avatar.jpg'
      }
    }
    
    vi.mocked(supabase.auth.getUser).mockResolvedValue({ data: { user: mockUser as any }, error: null })

    render(
      <ProfileProvider>
        <TestComponent />
      </ProfileProvider>
    )

    // Initially should be loading or "no profile" if we don't have it yet. 
    // In our implementation we'll try to get it on mount.
    expect(screen.queryByTestId('loading')).toBeDefined()
    
    await waitFor(() => {
      expect(screen.queryByTestId('loading')).toBeNull()
    })

    expect(screen.getByTestId('name').textContent).toBe('Test User')
    expect(screen.getByTestId('email').textContent).toBe('test@example.com')
    expect(screen.getByTestId('bio').textContent).toBe('Test Bio')
  })

  it('updates profile data', async () => {
    const mockUser = {
      id: 'user-123',
      email: 'test@example.com',
      user_metadata: {
        full_name: 'Test User',
        bio: 'Test Bio'
      }
    }
    
    vi.mocked(supabase.auth.getUser).mockResolvedValue({ data: { user: mockUser as any }, error: null })
    vi.mocked(supabase.auth.updateUser).mockResolvedValue({ 
      data: { 
        user: { 
          ...mockUser, 
          user_metadata: { ...mockUser.user_metadata, full_name: 'Updated Name', bio: 'Updated Bio' } 
        } as any 
      }, 
      error: null 
    })

    render(
      <ProfileProvider>
        <TestComponent />
      </ProfileProvider>
    )

    await waitFor(() => expect(screen.queryByTestId('loading')).toBeNull())

    await act(async () => {
      screen.getByText('Update Profile').click()
    })

    expect(supabase.auth.updateUser).toHaveBeenCalledWith({
      data: {
        full_name: 'Updated Name',
        bio: 'Updated Bio'
      }
    })

    expect(screen.getByTestId('name').textContent).toBe('Updated Name')
    expect(screen.getByTestId('bio').textContent).toBe('Updated Bio')
  })

  it('throws error when used outside of ProfileProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<TestComponent />)).toThrow('useProfile must be used within a ProfileProvider')
    spy.mockRestore()
  })
})
