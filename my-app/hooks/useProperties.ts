'use client'

import { useState, useEffect, useMemo } from 'react'
import { Property } from '@/lib/types'
import { fetchAllProperties } from '@/lib/api'
import { mockProperties } from '@/data/mock-properties'
import { FilterState } from '@/lib/filter-context'

export function useProperties(filters?: FilterState) {
  const [allProperties, setAllProperties] = useState<Property[]>(mockProperties)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadProperties() {
      try {
        const data = await fetchAllProperties()
        if (data && data.length > 0) {
          setAllProperties(data)
        }
      } catch (error) {
        console.error('Error fetching properties from DB, using mocks:', error)
      } finally {
        setLoading(false)
      }
    }

    loadProperties()
  }, [])

  const filteredProperties = useMemo(() => {
    if (!filters) return allProperties

    return allProperties.filter((property) => {
      // 1. Category (Buy/Rent)
      if (filters.category !== 'All' && property.category !== filters.category) {
        return false
      }

      // 2. Search Query (Title, City, Address)
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase()
        const titleMatch = property.title.toLowerCase().includes(query)
        const cityMatch = typeof property.location === 'object' && property.location.city.toLowerCase().includes(query)
        const addressMatch = typeof property.location === 'object' && property.location.address.toLowerCase().includes(query)
        
        if (!titleMatch && !cityMatch && !addressMatch) {
          return false
        }
      }

      // 3. Price Range
      if (property.price < filters.priceRange[0] || property.price > filters.priceRange[1]) {
        return false
      }

      // 4. Property Types
      if (filters.propertyTypes.length > 0 && !filters.propertyTypes.includes(property.propertyType)) {
        return false
      }

      // 5. Bedrooms
      if (filters.beds.length > 0) {
        const match = filters.beds.some(bed => {
          if (bed === '5+') return property.beds >= 5
          return property.beds === parseInt(bed)
        })
        if (!match) return false
      }

      // 6. Advanced Filters
      const { advancedFilters: adv } = filters
      
      // Schools
      if (adv.schools && (property.schools || 0) < adv.schools) {
        return false
      }

      // Transit Score
      if (adv.transitScore && (property.transitScore || 0) < adv.transitScore) {
        return false
      }

      // Amenities (Must have all selected)
      if (adv.amenities.length > 0) {
        const propertyAmenityNames = property.amenities.map(a => a.name)
        const hasAllAmenities = adv.amenities.every(name => propertyAmenityNames.includes(name))
        if (!hasAllAmenities) return false
      }

      // Building Age
      if (adv.buildingAge) {
        if (adv.buildingAge === 'new' && !property.isNew) return false
        // Add more age logic if needed, currently data only has isNew
      }

      return true
    })
  }, [allProperties, filters])

  const getPropertyById = (id: string) => {
    return allProperties.find(p => p.id === id)
  }

  return {
    properties: filteredProperties,
    allProperties,
    loading,
    getPropertyById,
  }
}
