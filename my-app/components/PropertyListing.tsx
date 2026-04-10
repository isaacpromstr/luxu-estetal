'use client'

import React from 'react'
import { PropertyCard, FeaturedPropertyCard } from '@/components/PropertyCard'
import { useProperties } from '@/hooks/useProperties'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'
import { useFilter } from '@/lib/filter-context'

export function PropertyListing() {
  const { state, setCategory } = useFilter()
  const { properties, allProperties } = useProperties(state)

  // Featured properties (first 2 exclusive ones from ALL properties, ignoring filters for featured section usually)
  // or maybe we want filtered ones? Usually featured is a separate set.
  // The original code used `properties` (filtered). Let's stick to allProperties for featured section to ensure it always shows something.
  const featuredProperties = allProperties.filter(p => p.badges.includes('EXCLUSIVE')).slice(0, 2)
  if (featuredProperties.length === 0) featuredProperties.push(...allProperties.slice(0, 2))

  // Grid properties (use filtered list)
  const gridProperties = properties.slice(0, 8) // Show up to 8 in the grid

  return (
    <div className="space-y-16 px-6 pb-20 max-w-7xl mx-auto">
      {/* Featured Collections */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Featured Collections</h2>
            <p className="text-muted-foreground text-sm">Curated properties for the discerning eye.</p>
          </div>
          <Button variant="link" className="text-zinc-500 hover:text-zinc-900 gap-1 group no-underline">
            View all <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredProperties.map((property) => (
            <FeaturedPropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* New in Market */}
      <section className="space-y-8 pt-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              {state.searchQuery ? `Search Results for "${state.searchQuery}"` : 'New in Market'}
            </h2>
            <p className="text-muted-foreground text-sm">
              {properties.length} properties found matching your criteria.
            </p>
          </div>
          
          <Tabs 
            value={state.category} 
            onValueChange={(v) => setCategory(v as any)}
            className="w-auto"
          >
            <TabsList className="bg-zinc-100 rounded-lg p-1 h-10">
              <TabsTrigger value="All" className="rounded-md px-6 text-sm font-medium data-[state=active]:bg-zinc-900 data-[state=active]:text-white">All</TabsTrigger>
              <TabsTrigger value="Buy" className="rounded-md px-6 text-sm font-medium data-[state=active]:bg-zinc-900 data-[state=active]:text-white">Buy</TabsTrigger>
              <TabsTrigger value="Rent" className="rounded-md px-6 text-sm font-medium data-[state=active]:bg-zinc-900 data-[state=active]:text-white">Rent</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {gridProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {gridProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="text-xl font-semibold">No properties found</div>
            <p className="text-muted-foreground max-w-xs mx-auto">
              Try adjusting your filters or search query to find more results.
            </p>
            <Button variant="outline" onClick={() => setCategory('All')}>
              Reset Category
            </Button>
          </div>
        )}

        {/* Pagination */}
        {gridProperties.length >= 8 && (
          <div className="flex justify-center pt-10">
            <Button variant="outline" size="lg" className="rounded-2xl px-14 h-14 border-zinc-200 text-foreground font-semibold hover:bg-zinc-50 transition-all">
              Load more properties
            </Button>
          </div>
        )}
      </section>
    </div>
  )
}
