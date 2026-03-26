import { describe, it, expect } from 'vitest'

describe('Supabase Environment Variables', () => {
  it('should have NEXT_PUBLIC_SUPABASE_URL defined', () => {
    expect(process.env.NEXT_PUBLIC_SUPABASE_URL).toBeDefined()
    expect(process.env.NEXT_PUBLIC_SUPABASE_URL).not.toBe('')
  })

  it('should have NEXT_PUBLIC_SUPABASE_ANON_KEY or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY defined', () => {
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY
    expect(key).toBeDefined()
    expect(key).not.toBe('')
  })
})
