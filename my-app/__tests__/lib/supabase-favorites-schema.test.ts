import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'

describe('Supabase Favorites Schema', () => {
  const migrationsDir = path.resolve(process.cwd(), 'supabase/migrations')
  const files = fs.readdirSync(migrationsDir)
  const migrationFile = files.find(f => f.includes('create_favorites_table'))

  it('should have a migration file for the favorites table', () => {
    expect(migrationFile).toBeDefined()
  })

  it('should contain all required columns for the favorites table', () => {
    const content = fs.readFileSync(path.join(migrationsDir, migrationFile!), 'utf-8').toLowerCase()

    const requiredColumns = ['id', 'user_id', 'property_id', 'created_at']
    requiredColumns.forEach(column => {
      expect(content).toContain(column)
    })
    
    expect(content).toContain('unique(user_id, property_id)')
    expect(content).toContain('references auth.users(id)')
    expect(content).toContain('references public.properties(id)')
  })

  it('should enable RLS and set up private access policies', () => {
    const content = fs.readFileSync(path.join(migrationsDir, migrationFile!), 'utf-8').toLowerCase()
    
    expect(content).toContain('alter table public.favorites enable row level security')
    expect(content).toContain('create policy "users can view their own favorites"')
    expect(content).toContain('create policy "users can insert their own favorites"')
    expect(content).toContain('create policy "users can delete their own favorites"')
    expect(content).toContain('auth.uid() = user_id')
  })
})
