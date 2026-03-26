import { describe, it, expect } from 'vitest'
import { supabase } from '@/lib/supabase'

describe('Supabase Live Data Verification', () => {
  it('should be able to fetch at least one property from the live database', async () => {
    // Try fetching from storage buckets to verify connection
    const { data: bucketData, error: bucketError } = await supabase
      .storage
      .listBuckets()
    
    if (bucketError) {
      console.error('Bucket fetch error:', JSON.stringify(bucketError, null, 2))
    }
    console.log('Bucket Data:', bucketData)

    expect(bucketError).toBeNull()
    expect(bucketData).toBeDefined()
    
    const { data: simpleData, error: simpleError } = await supabase
      .from('properties')
      .select('*')
      .limit(1)
    
    if (simpleError) {
      console.error('Simple fetch error:', JSON.stringify(simpleError, null, 2))
    }
    console.log('Simple Data:', simpleData)

    expect(simpleError).toBeNull()
    expect(simpleData).toBeDefined()
    expect(simpleData && simpleData.length).toBeGreaterThan(0)
  })
})
