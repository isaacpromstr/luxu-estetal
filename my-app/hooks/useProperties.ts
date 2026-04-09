'use client'

import { useState, useEffect } from 'react'
import { Property } from '@/lib/types'
import { fetchAllProperties } from '@/lib/api'
import { mockProperties } from '@/data/mock-properties'

export function useProperties() {
  const [properties, setProperties] = useState<Property[]>(mockProperties)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadProperties() {
      try {
        const data = await fetchAllProperties()
        if (data && data.length > 0) {
          setProperties(data)
        }
      } catch (error) {
        console.error('Error fetching properties from DB, using mocks:', error)
      } finally {
        setLoading(false)
      }
    }

    loadProperties()
  }, [])

  const getPropertyById = (id: string) => {
    return properties.find(p => p.id === id)
  }

  return {
    properties,
    loading,
    getPropertyById,
  }
}
