import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'

describe('Supabase Schema Migration', () => {
  it('should have a migration file for the properties table', () => {
    const migrationsDir = path.resolve(process.cwd(), 'supabase/migrations')
    const files = fs.readdirSync(migrationsDir)
    const migrationFile = files.find(f => f.includes('create_properties_table'))
    expect(migrationFile).toBeDefined()
  })

  it('should contain all required columns for the properties table', () => {
    const migrationsDir = path.resolve(process.cwd(), 'supabase/migrations')
    const files = fs.readdirSync(migrationsDir)
    const migrationFile = files.find(f => f.includes('create_properties_table'))
    const content = fs.readFileSync(path.join(migrationsDir, migrationFile!), 'utf-8').toLowerCase()

    const requiredColumns = [
      'id', 'created_at', 'updated_at', 'title', 'slug', 'description', 
      'price', 'type', 'status', 'address', 'city', 'state', 
      'latitude', 'longitude', 'beds', 'baths', 'sqft', 'images', 
      'amenities', 'featured'
    ]

    requiredColumns.forEach(column => {
      expect(content).toContain(column)
    })
  })
})
