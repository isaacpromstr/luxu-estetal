import { renderHook, act } from '@testing-library/react'
import { useFavorites } from '@/hooks/useFavorites'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import * as api from '@/lib/api'
import { supabase } from '@/lib/supabase'
import { FavoritesProvider } from '@/lib/FavoritesContext'
import React from 'react'

// Mock API and Supabase
vi.mock('@/lib/api', () => ({
  fetchFavorites: vi.fn(),
  addFavorite: vi.fn(),
  removeFavorite: vi.fn(),
}))

vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(),
      onAuthStateChange: vi.fn(() => ({
        data: { subscription: { unsubscribe: vi.fn() } },
      })),
    },
  },
}))

describe('useFavorites hook', () => {
  const mockUserId = '123e4567-e89b-12d3-a456-426614174001'
  const mockProperties = [
    { id: '123e4567-e89b-12d3-a456-426614174002', title: 'Prop 1', isFavorite: true },
    { id: '123e4567-e89b-12d3-a456-426614174003', title: 'Prop 2', isFavorite: true },
  ]

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <FavoritesProvider>{children}</FavoritesProvider>
  )

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: { id: mockUserId } } as any },
      error: null,
    })
  })

  it('should fetch favorites on mount', async () => {
    vi.mocked(api.fetchFavorites).mockResolvedValue(mockProperties as any)

    const { result } = renderHook(() => useFavorites(), { wrapper })

    // Initial state
    expect(result.current.loading).toBe(true)

    // Wait for fetch
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0))
    })

    expect(result.current.favorites).toHaveLength(2)
    expect(result.current.loading).toBe(false)
    expect(api.fetchFavorites).toHaveBeenCalledWith(mockUserId)
  })

  it('should toggle favorite status', async () => {
    vi.mocked(api.fetchFavorites).mockResolvedValue(mockProperties as any)
    vi.mocked(api.addFavorite).mockResolvedValue(undefined)
    vi.mocked(api.removeFavorite).mockResolvedValue(undefined)

    const { result } = renderHook(() => useFavorites(), { wrapper })

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0))
    })

    const propId1 = mockProperties[0].id
    // Test removing favorite
    await act(async () => {
      await result.current.toggleFavorite(propId1)
    })

    expect(api.removeFavorite).toHaveBeenCalledWith(mockUserId, propId1)
    expect(result.current.favorites).toHaveLength(1)
    expect(result.current.isFavorite(propId1)).toBe(false)

    // Test adding favorite
    const validUuid = '123e4567-e89b-12d3-a456-426614174000'
    await act(async () => {
      await result.current.toggleFavorite(validUuid)
    })

    expect(api.addFavorite).toHaveBeenCalledWith(mockUserId, validUuid)
  })

  it('should check if a property is favorite', async () => {
    vi.mocked(api.fetchFavorites).mockResolvedValue(mockProperties as any)
    const { result } = renderHook(() => useFavorites(), { wrapper })

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0))
    })

    expect(result.current.isFavorite(mockProperties[0].id)).toBe(true)
    expect(result.current.isFavorite('non-existent')).toBe(false)
  })

  it('should update favorites when auth state changes', async () => {
    let authCallback: any
    vi.mocked(supabase.auth.onAuthStateChange).mockImplementation((cb) => {
      authCallback = cb
      return { data: { subscription: { unsubscribe: vi.fn() } } } as any
    })

    vi.mocked(api.fetchFavorites).mockResolvedValue(mockProperties as any)

    const { result } = renderHook(() => useFavorites(), { wrapper })

    // Wait for initial load
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0))
    })
    expect(result.current.favorites).toHaveLength(2)

    // Trigger auth change to signed out
    await act(async () => {
      authCallback('SIGNED_OUT', null)
    })

    expect(result.current.favorites).toHaveLength(0)
    expect(result.current.loading).toBe(false)

    // Trigger auth change to signed in
    vi.mocked(api.fetchFavorites).mockResolvedValue([mockProperties[0]] as any)
    await act(async () => {
      authCallback('SIGNED_IN', { user: { id: 'new-user' } } as any)
    })

    // Wait for fetch
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0))
    })
    expect(api.fetchFavorites).toHaveBeenCalledWith('new-user')
    expect(result.current.favorites).toHaveLength(1)
  })

  it('should refresh favorites when refresh is called', async () => {
    vi.mocked(api.fetchFavorites).mockResolvedValue(mockProperties as any)
    const { result } = renderHook(() => useFavorites(), { wrapper })

    // Wait for initial load
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0))
    })

    await act(async () => {
      await result.current.refresh()
    })

    expect(api.fetchFavorites).toHaveBeenCalledTimes(2) // Mount + Refresh
  })

  it('should not toggle if UUID is invalid', async () => {
    const { result } = renderHook(() => useFavorites(), { wrapper })
    
    // Mock window.alert
    const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {})
    
    await act(async () => {
      await result.current.toggleFavorite('invalid-uuid')
    })

    expect(api.addFavorite).not.toHaveBeenCalled()
    expect(api.removeFavorite).not.toHaveBeenCalled()
    expect(alertMock).toHaveBeenCalled()
    
    alertMock.mockRestore()
  })
})
