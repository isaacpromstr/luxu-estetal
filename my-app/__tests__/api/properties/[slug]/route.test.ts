import { describe, it, expect, vi, beforeEach } from 'vitest'
import { GET } from '@/app/api/properties/[slug]/route'
import { supabase } from '@/lib/supabase'
import { NextResponse } from 'next/server'

vi.mock('@/lib/supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: vi.fn()
        }))
      }))
    }))
  }
}))

vi.mock('next/server', () => ({
  NextResponse: {
    json: vi.fn((data, init) => ({
      json: async () => data,
      status: init?.status || 200
    }))
  }
}))

describe('GET /api/properties/[slug]', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should return a property when it exists', async () => {
    const mockProperty = { id: '1', title: 'Test Property', slug: 'test-property' }
    
    // Mock successful fetch
    const mockSingle = vi.fn().mockResolvedValue({ data: mockProperty, error: null })
    const mockEq = vi.fn(() => ({ single: mockSingle }))
    const mockSelect = vi.fn(() => ({ eq: mockEq }))
    const mockFrom = vi.fn(() => ({ select: mockSelect }))
    
    vi.mocked(supabase.from).mockImplementation(mockFrom as any)

    const request = new Request('http://localhost:3000/api/properties/test-property')
    const params = Promise.resolve({ slug: 'test-property' })

    const response = await GET(request, { params })
    const data = await (response as any).json()

    expect(supabase.from).toHaveBeenCalledWith('properties')
    expect(mockSelect).toHaveBeenCalledWith('*')
    expect(mockEq).toHaveBeenCalledWith('slug', 'test-property')
    expect(data).toEqual(mockProperty)
    expect(response.status).toBe(200)
  })

  it('should return 404 when property does not exist', async () => {
    // Mock 404 error from Supabase (PGRST116)
    const mockSingle = vi.fn().mockResolvedValue({ data: null, error: { message: 'Not found', code: 'PGRST116' } })
    const mockEq = vi.fn(() => ({ single: mockSingle }))
    const mockSelect = vi.fn(() => ({ eq: mockEq }))
    const mockFrom = vi.fn(() => ({ select: mockSelect }))
    
    vi.mocked(supabase.from).mockImplementation(mockFrom as any)

    const request = new Request('http://localhost:3000/api/properties/non-existent')
    const params = Promise.resolve({ slug: 'non-existent' })

    const response = await GET(request, { params })
    
    expect(response.status).toBe(404)
  })

  it('should return 500 when database error occurs', async () => {
    // Mock 500 error from Supabase
    const mockSingle = vi.fn().mockResolvedValue({ data: null, error: { message: 'DB Error', code: 'ERROR' } })
    const mockEq = vi.fn(() => ({ single: mockSingle }))
    const mockSelect = vi.fn(() => ({ eq: mockEq }))
    const mockFrom = vi.fn(() => ({ select: mockSelect }))
    
    vi.mocked(supabase.from).mockImplementation(mockFrom as any)

    const request = new Request('http://localhost:3000/api/properties/error')
    const params = Promise.resolve({ slug: 'error' })

    const response = await GET(request, { params })
    
    expect(response.status).toBe(500)
  })
})
