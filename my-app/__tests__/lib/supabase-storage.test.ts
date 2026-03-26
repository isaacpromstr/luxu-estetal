import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'

describe('Supabase Storage Configuration', () => {
  it('should have a migration file to create the property-images bucket', () => {
    const migrationsDir = path.resolve(process.cwd(), 'supabase/migrations')
    const files = fs.readdirSync(migrationsDir)
    const migrationFile = files.find(f => f.includes('create_storage_buckets'))
    expect(migrationFile).toBeDefined()
  })

  it('should contain SQL to create the property-images bucket', () => {
    const migrationsDir = path.resolve(process.cwd(), 'supabase/migrations')
    const files = fs.readdirSync(migrationsDir)
    const migrationFile = files.find(f => f.includes('create_storage_buckets'))
    const content = fs.readFileSync(path.join(migrationsDir, migrationFile!), 'utf-8').toLowerCase()
    
    expect(content).toContain('property-images')
    expect(content).toContain('insert into storage.buckets')
  })
})
