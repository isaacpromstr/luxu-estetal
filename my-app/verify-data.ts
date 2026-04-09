import * as dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

import { createClient } from '@supabase/supabase-js'
import { mockProperties } from './data/mock-properties'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables in .env.local')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function verifyData() {
  console.log('Checking properties in database...')
  
  const { data, error } = await supabase
    .from('properties')
    .select('id, title')
  
  if (error) {
    console.error('Error fetching properties:', error)
    return
  }

  console.log(`Found ${data?.length || 0} properties in database.`)
  
  const dbIds = new Set((data || []).map(p => p.id))
  
  mockProperties.forEach(p => {
    if (dbIds.has(p.id)) {
      console.log(`✅ Property found: ${p.title} (${p.id})`)
    } else {
      console.log(`❌ Property MISSING: ${p.title} (${p.id})`)
    }
  })
}

verifyData()
