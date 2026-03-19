'use client'

import React from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Hero() {
  const categories = ['All', 'House', 'Apartment', 'Villa', 'Penthouse']

  return (
    <section className="flex flex-col items-center justify-center py-20 px-6 text-center space-y-10">
      {/* Headline */}
      <h1 className="text-4xl md:text-6xl font-medium tracking-tight text-foreground max-w-3xl">
        Find your <span className="relative inline-block after:content-[''] after:absolute after:bottom-1 after:left-0 after:w-full after:h-2 after:bg-primary/20 after:-z-10">sanctuary</span>.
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
            className="w-full h-14 pl-12 pr-32 rounded-full border-muted bg-background text-base shadow-sm focus-visible:ring-primary"
          />
          <div className="absolute inset-y-1.5 right-1.5 flex items-center">
            <Button size="lg" className="h-11 px-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium">
              Search
            </Button>
          </div>
        </div>

        {/* Filters & Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 w-full">
          {categories.map((category) => (
            <Button
              key={category}
              variant={category === 'All' ? 'default' : 'outline'}
              size="sm"
              className={`rounded-full px-6 h-9 font-medium transition-all ${
                category === 'All' ? 'bg-foreground text-background hover:bg-foreground/90' : 'text-muted-foreground hover:border-primary hover:text-primary'
              }`}
            >
              {category}
            </Button>
          ))}
          
          <div className="hidden md:block h-6 w-px bg-border mx-2" />
          
          <Button variant="ghost" size="sm" className="rounded-full gap-2 text-muted-foreground hover:text-foreground">
            <SlidersHorizontal className="size-4" />
            <span>Filters</span>
          </Button>
        </div>
      </div>
    </section>
  )
}
