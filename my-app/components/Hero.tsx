'use client'

import React, { useState, useEffect } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FilterModal } from './FilterModal'
import { useFilter } from '@/lib/filter-context'

export function Hero() {
  const { state, setQuery, setPropertyTypes } = useFilter()
  const [localQuery, setLocalQuery] = useState(state.searchQuery)
  const categories = ['All', 'House', 'Apartment', 'Villa', 'Penthouse']

  // Update local query when context changes (e.g. on reset)
  useEffect(() => {
    setLocalQuery(state.searchQuery)
  }, [state.searchQuery])

  // Debounce search query update
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localQuery !== state.searchQuery) {
        setQuery(localQuery)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [localQuery, setQuery, state.searchQuery])

  const handleCategoryClick = (category: string) => {
    if (category === 'All') {
      setPropertyTypes([])
    } else {
      setPropertyTypes([category])
    }
  }

  const isCategoryActive = (category: string) => {
    if (category === 'All') {
      return state.propertyTypes.length === 0
    }
    return state.propertyTypes.includes(category)
  }

  return (
    <section className="flex flex-col items-center justify-center py-20 px-6 text-center space-y-10">
      {/* Headline */}
      <h1 className="text-4xl md:text-6xl font-medium tracking-tight text-foreground max-w-3xl">
        Find your <span className="relative inline-block after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[3px] after:bg-primary/40">sanctuary</span>.
      </h1>

      {/* Search Bar Container */}
      <div className="w-full max-w-3xl flex flex-col items-center gap-6">
        <div className="w-full relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="size-5 text-muted-foreground" />
          </div>
          <Input 
            type="text" 
            placeholder="Search by city, neighborhood, or address..." 
            className="w-full h-14 pl-12 pr-32 rounded-full border-muted bg-background text-base shadow-sm focus-visible:ring-primary focus-visible:border-primary"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
          />
          <div className="absolute inset-y-1.5 right-1.5 flex items-center">
            <Button size="lg" className="h-11 px-8 rounded-full bg-primary hover:bg-primary/90 text-white font-medium">
              Search
            </Button>
          </div>
        </div>

        {/* Filters & Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 w-full">
          {categories.map((category) => (
            <Button
              key={category}
              variant={isCategoryActive(category) ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleCategoryClick(category)}
              className={`rounded-full px-6 h-9 font-medium transition-all ${
                isCategoryActive(category) ? 'bg-zinc-900 text-white hover:bg-zinc-800 border-none' : 'text-muted-foreground border-zinc-200 hover:border-primary hover:text-primary'
              }`}
            >
              {category}
            </Button>
          ))}
          
          <div className="hidden md:block h-6 w-px bg-border mx-2" />
          
          <FilterModal />
        </div>
      </div>
    </section>
  )
}
