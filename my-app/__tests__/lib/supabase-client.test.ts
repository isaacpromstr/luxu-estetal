import { describe, it, expect } from 'vitest'
import { supabase } from '@/lib/supabase'

describe('Supabase Client Utility', () => {
  it('should export a supabase client instance', () => {
    expect(supabase).toBeDefined()
    // We can check if it has the expected methods
    expect(supabase.from).toBeInstanceOf(Function)
    expect(supabase.storage.from).toBeInstanceOf(Function)
  })
})
