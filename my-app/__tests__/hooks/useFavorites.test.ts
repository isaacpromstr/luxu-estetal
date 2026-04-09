import { renderHook, act } from '@testing-library/react'
import { useFavorites } from '@/hooks/useFavorites'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import * as api from '@/lib/api'
import { supabase } from '@/lib/supabase'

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
  const mockUserId = 'user-123'
  const mockProperties = [
    { id: '1', title: 'Prop 1', isFavorite: true },
    { id: '2', title: 'Prop 2', isFavorite: true },
  ]

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: { id: mockUserId } } as any },
      error: null,
    })
  })

  it('should fetch favorites on mount', async () => {
    vi.mocked(api.fetchFavorites).mockResolvedValue(mockProperties as any)

    const { result } = renderHook(() => useFavorites())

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

    const { result } = renderHook(() => useFavorites())

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0))
    })

    // Test removing favorite
    await act(async () => {
      await result.current.toggleFavorite('1')
    })

    expect(api.removeFavorite).toHaveBeenCalledWith(mockUserId, '1')
    expect(result.current.favorites).toHaveLength(1)
    expect(result.current.isFavorite('1')).toBe(false)

    // Test adding favorite
    await act(async () => {
      await result.current.toggleFavorite('3')
    })

    expect(api.addFavorite).toHaveBeenCalledWith(mockUserId, '3')
    // Note: In real implementation, we might want to re-fetch or optimistically update
  })

  it('should check if a property is favorite', async () => {
    vi.mocked(api.fetchFavorites).mockResolvedValue(mockProperties as any)
    const { result } = renderHook(() => useFavorites())

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0))
    })

    expect(result.current.isFavorite('1')).toBe(true)
    expect(result.current.isFavorite('3')).toBe(false)
  })

  it('should update favorites when auth state changes', async () => {
    let authCallback: any
    vi.mocked(supabase.auth.onAuthStateChange).mockImplementation((cb) => {
      authCallback = cb
      return { data: { subscription: { unsubscribe: vi.fn() } } } as any
    })

    vi.mocked(api.fetchFavorites).mockResolvedValue(mockProperties as any)

    const { result } = renderHook(() => useFavorites())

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
      authCallback('SIGNED_IN', { user: { id: 'new-user' } })
    })

    // Wait for fetch
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0))
    })
    expect(api.fetchFavorites).toHaveBeenCalledWith('new-user')
    expect(result.current.favorites).toHaveLength(1)
  })
})
