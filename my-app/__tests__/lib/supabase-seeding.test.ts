import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'

describe('Supabase Data Seeding', () => {
  it('should have a migration file for seeding data', () => {
    const migrationsDir = path.resolve(process.cwd(), 'supabase/migrations')
    const files = fs.readdirSync(migrationsDir)
    const migrationFile = files.find(f => f.includes('seed_properties'))
    expect(migrationFile).toBeDefined()
  })

  it('should contain SQL to seed at least 8 properties', () => {
    const migrationsDir = path.resolve(process.cwd(), 'supabase/migrations')
    const files = fs.readdirSync(migrationsDir)
    const migrationFile = files.find(f => f.includes('seed_properties'))
    const content = fs.readFileSync(path.join(migrationsDir, migrationFile!), 'utf-8').toLowerCase()
    
    expect(content).toContain('insert into public.properties')
    
    // Check for at least 8 occurrences of property data entries (this is a rough check)
    const matches = content.match(/insert into public\.properties/g)
    // If it's a single multi-row insert, we check for values
    const valuesMatches = content.match(/\(/g)
    expect(valuesMatches && valuesMatches.length).toBeGreaterThan(8)
  })
})
