'use client'

import React from 'react'
import { PropertyCard } from './PropertyCard'
import { useFavorites } from '@/hooks/useFavorites'
import { Loader2, Heart, Search } from 'lucide-react'
import { Button } from './ui/button'
import Link from 'next/link'

export function FavoritePropertiesList() {
  const { favorites, loading } = useFavorites()

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12" data-testid="loading-favorites">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-muted-foreground mt-4 font-medium">Loading your favorites...</p>
      </div>
    )
  }

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 bg-muted/20 rounded-3xl border-2 border-dashed border-muted-foreground/20 text-center px-4">
        <div className="size-16 bg-muted rounded-full flex items-center justify-center mb-6">
          <Heart className="size-8 text-muted-foreground" />
        </div>
        <p className="text-lg font-medium text-foreground mb-2">No favorite properties yet</p>
        <p className="text-muted-foreground mb-8 max-w-sm">
          Browse properties and click the heart icon to save them here.
        </p>
        <Link href="/">
          <Button className="rounded-full px-8">
            Explore Properties
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {favorites.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  )
}
