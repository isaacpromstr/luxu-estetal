import { createClient } from '@supabase/supabase-js'
import * as dotenv from 'dotenv'
import path from 'path'

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase environment variables')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function verifyData() {
  console.log('🔍 Verifying Supabase data retrieval...')
  
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .limit(5)

  if (error) {
    console.error('❌ Error fetching properties:', error.message)
    process.exit(1)
  }

  if (!data || data.length === 0) {
    console.warn('⚠️ No properties found in the database.')
  } else {
    console.log(`✅ Successfully fetched ${data.length} properties:`)
    data.forEach((property, index) => {
      console.log(`${index + 1}. ${property.title} (${property.slug}) - $${property.price}`)
    })
  }
}

verifyData()
