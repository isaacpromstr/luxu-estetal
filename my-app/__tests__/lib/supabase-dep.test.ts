import { describe, it, expect } from 'vitest'

describe('Supabase Dependency', () => {
  it('should be able to import createClient from @supabase/supabase-js', async () => {
    const { createClient } = await import('@supabase/supabase-js')
    expect(createClient).toBeDefined()
  })
})
