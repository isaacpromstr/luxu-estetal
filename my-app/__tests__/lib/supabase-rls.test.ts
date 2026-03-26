import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'

describe('Supabase RLS Configuration', () => {
  it('should have a migration file to set up RLS policies', () => {
    const migrationsDir = path.resolve(process.cwd(), 'supabase/migrations')
    const files = fs.readdirSync(migrationsDir)
    const migrationFile = files.find(f => f.includes('setup_rls_policies'))
    expect(migrationFile).toBeDefined()
  })

  it('should contain SQL to enable RLS and create public read policies', () => {
    const migrationsDir = path.resolve(process.cwd(), 'supabase/migrations')
    const files = fs.readdirSync(migrationsDir)
    const migrationFile = files.find(f => f.includes('setup_rls_policies'))
    const content = fs.readFileSync(path.join(migrationsDir, migrationFile!), 'utf-8').toLowerCase()
    
    expect(content).toContain('alter table public.properties enable row level security')
    expect(content).toContain('create policy "allow public read access on properties"')
    expect(content).toContain('create policy "allow public read access on property images"')
    expect(content).toContain('bucket_id = \'property-images\'')
  })
})
