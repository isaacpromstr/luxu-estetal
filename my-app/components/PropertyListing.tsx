'use client'

import React, { useState } from 'react'
import { PropertyCard, FeaturedPropertyCard } from '@/components/PropertyCard'
import { useProperties } from '@/hooks/useProperties'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'

export function PropertyListing() {
  const { properties } = useProperties()
  const [activeCategory, setActiveCategory] = useState<'All' | 'Buy' | 'Rent'>('All')

  // Featured properties (first 2 exclusive ones or just first 2)
  const featuredProperties = properties.filter(p => p.badges.includes('EXCLUSIVE')).slice(0, 2)
  if (featuredProperties.length === 0) featuredProperties.push(...properties.slice(0, 2))

  // New in market properties
  const filteredProperties = properties.filter(p => {
    if (activeCategory === 'All') return true
    return p.category === activeCategory
  }).slice(0, 6) // Initial 6 for the grid

  return (
    <div className="space-y-16 px-6 pb-20 max-w-7xl mx-auto">
      {/* Featured Collections */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold tracking-tight">Featured Collections</h2>
            <p className="text-muted-foreground">Curated properties for the discerning eye.</p>
          </div>
          <Button variant="link" className="text-primary gap-1 group">
            View all <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {featuredProperties.map((property) => (
            <FeaturedPropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* New in Market */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold tracking-tight">New in Market</h2>
            <p className="text-muted-foreground">Fresh opportunities added this week.</p>
          </div>
          
          <Tabs 
            value={activeCategory} 
            onValueChange={(v) => setActiveCategory(v as any)}
            className="w-auto"
          >
            <TabsList className="bg-muted/50 rounded-full p-1">
              <TabsTrigger value="All" className="rounded-full px-6 data-[state=active]:bg-foreground data-[state=active]:text-background">All</TabsTrigger>
              <TabsTrigger value="Buy" className="rounded-full px-6 data-[state=active]:bg-foreground data-[state=active]:text-background">Buy</TabsTrigger>
              <TabsTrigger value="Rent" className="rounded-full px-6 data-[state=active]:bg-foreground data-[state=active]:text-background">Rent</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center pt-8">
          <Button variant="outline" size="lg" className="rounded-full px-12 h-12 border-muted hover:border-primary hover:text-primary transition-all">
            Load more properties
          </Button>
        </div>
      </section>
    </div>
  )
}
