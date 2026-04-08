import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'

describe('Supabase Profiles Schema Migration', () => {
  it('should have a migration file for the profiles table', () => {
    const migrationsDir = path.resolve(process.cwd(), 'supabase/migrations')
    const files = fs.readdirSync(migrationsDir)
    const migrationFile = files.find(f => f.includes('create_profiles_table'))
    expect(migrationFile).toBeDefined()
  })

  it('should contain all required columns for the profiles table', () => {
    const migrationsDir = path.resolve(process.cwd(), 'supabase/migrations')
    const files = fs.readdirSync(migrationsDir)
    const migrationFile = files.find(f => f.includes('create_profiles_table'))
    const content = fs.readFileSync(path.join(migrationsDir, migrationFile!), 'utf-8').toLowerCase()

    const requiredColumns = [
      'id', 'full_name', 'avatar_url', 'email'
    ]

    requiredColumns.forEach(column => {
      expect(content).toContain(column)
    })
  })

  it('should include RLS policy setup for profiles', () => {
    const migrationsDir = path.resolve(process.cwd(), 'supabase/migrations')
    const files = fs.readdirSync(migrationsDir)
    const migrationFile = files.find(f => f.includes('create_profiles_table'))
    const content = fs.readFileSync(path.join(migrationsDir, migrationFile!), 'utf-8').toLowerCase()

    expect(content).toContain('enable row level security')
    expect(content).toContain('policy')
  })

  it('should include the auto-registration trigger', () => {
    const migrationsDir = path.resolve(process.cwd(), 'supabase/migrations')
    const files = fs.readdirSync(migrationsDir)
    const migrationFile = files.find(f => f.includes('create_profiles_table'))
    const content = fs.readFileSync(path.join(migrationsDir, migrationFile!), 'utf-8').toLowerCase()

    expect(content).toContain('create function')
    expect(content).toContain('create trigger')
    expect(content).toContain('on auth.users')
  })
})
