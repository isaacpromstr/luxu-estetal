import { describe, it, expect, vi, beforeEach } from 'vitest'
import { GET } from '@/app/auth/callback/route'
import { supabase } from '@/lib/supabase'
import { NextResponse } from 'next/server'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      exchangeCodeForSession: vi.fn(),
    },
  },
}))

// Mock NextResponse
vi.mock('next/server', () => ({
  NextResponse: {
    redirect: vi.fn((url) => ({ url })),
  },
}))

describe('Auth Callback Route', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('exchanges code for session and redirects to origin', async () => {
    const request = new Request('http://localhost:3000/auth/callback?code=test-code')
    vi.mocked(supabase.auth.exchangeCodeForSession).mockResolvedValue({ data: {}, error: null } as any)

    await GET(request)

    expect(supabase.auth.exchangeCodeForSession).toHaveBeenCalledWith('test-code')
    expect(NextResponse.redirect).toHaveBeenCalledWith('http://localhost:3000/')
  })

  it('redirects to origin even if no code is present', async () => {
    const request = new Request('http://localhost:3000/auth/callback')
    
    await GET(request)

    expect(supabase.auth.exchangeCodeForSession).not.toHaveBeenCalled()
    expect(NextResponse.redirect).toHaveBeenCalledWith('http://localhost:3000/')
  })
})
