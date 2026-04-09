'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Bed, Bath, Maximize } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Property } from '@/lib/types'
import { useFavorites } from '@/hooks/useFavorites'

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { toggleFavorite, isFavorite } = useFavorites()
  const active = isFavorite(property.id)

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(property.id)
  }

  return (
    <Link href={`/property/${property.id}`} className="block h-full transition-transform duration-300 hover:-translate-y-1">
      <Card className="overflow-hidden border-none shadow-none hover:shadow-md transition-shadow group h-full bg-transparent">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        {/* Badges - Top Left */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {property.badges.filter(b => b === 'EXCLUSIVE' || b === 'NEW ARRIVAL').map((badge) => (
            <Badge key={badge} variant="secondary" className="bg-white/90 backdrop-blur-sm text-[10px] font-bold py-1 px-3 text-foreground rounded-full">
              {badge}
            </Badge>
          ))}
        </div>

        {/* Status Badge - Bottom Left (matches 'FOR SALE', 'FOR RENT' in image) */}
        <div className="absolute bottom-3 left-3 z-10">
          {property.badges.filter(b => b.startsWith('FOR ')).map((badge) => (
            <Badge key={badge} className="bg-primary/90 text-white text-[10px] font-bold py-1 px-3 border-none rounded-md">
              {badge}
            </Badge>
          ))}
        </div>
        
        {/* Favorite Button - Top Right */}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={handleFavoriteClick}
          aria-label="favorite"
          className="absolute top-3 right-3 z-10 size-9 rounded-full bg-white shadow-sm hover:bg-white text-muted-foreground hover:text-red-500 transition-colors"
        >
          <Heart className={`size-5 ${active ? 'fill-red-500 text-red-500' : ''}`} />
        </Button>

        {/* Cover Image */}
        <div className="w-full h-full bg-muted">
          <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${property.images[0]})` }}>
            <div className="w-full h-full bg-black/5" />
          </div>
        </div>
      </div>

      <CardContent className="px-0 py-4 space-y-3">
        <div className="space-y-1">
          <p className="text-xl font-bold text-foreground">{property.priceDisplay}</p>
          <h3 className="font-semibold text-foreground text-lg line-clamp-1">{property.title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-1">
            {typeof property.location === 'string' 
              ? property.location 
              : `${property.location.address}, ${property.location.city}`}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
            <Bed className="size-4" />
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
            <Bath className="size-4" />
            <span>{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
            <Maximize className="size-4" />
            <span>{property.area} m²</span>
          </div>
        </div>
      </CardContent>
    </Card>
    </Link>
  )
}

export function FeaturedPropertyCard({ property }: PropertyCardProps) {
  const { toggleFavorite, isFavorite } = useFavorites()
  const active = isFavorite(property.id)

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(property.id)
  }

  return (
    <Link href={`/property/${property.id}`} className="block h-full transition-transform duration-300 hover:-translate-y-1">
    <Card className="overflow-hidden border-none shadow-none hover:shadow-md transition-shadow group flex flex-col h-full bg-white rounded-3xl">
      <div className="relative w-full aspect-[16/9] md:aspect-[1.8/1] overflow-hidden rounded-3xl">
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          {property.badges.map((badge) => (
            <Badge key={badge} variant="secondary" className="bg-white/90 backdrop-blur-sm text-[10px] font-bold py-1 px-4 text-foreground rounded-full">
              {badge}
            </Badge>
          ))}
        </div>
        
        {/* Favorite Button */}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={handleFavoriteClick}
          aria-label="favorite"
          className="absolute top-4 right-4 z-10 size-10 rounded-full bg-white shadow-sm hover:bg-white text-muted-foreground hover:text-red-500 transition-colors"
        >
          <Heart className={`size-5 ${active ? 'fill-red-500 text-red-500' : ''}`} />
        </Button>

        {/* Cover Image */}
        <div className="w-full h-full bg-muted">
          <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url(${property.images[0]})` }}>
            <div className="w-full h-full bg-black/5" />
          </div>
        </div>
      </div>

      <CardContent className="p-6 flex flex-col justify-between space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-2xl font-bold tracking-tight text-foreground">{property.title}</h3>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <span className="text-sm font-medium">📍 {typeof property.location === 'string' ? property.location : `${property.location.address}, ${property.location.city}`}</span>
            </div>
          </div>
          <p className="text-2xl font-bold text-primary">{property.priceDisplay}</p>
        </div>

        <div className="flex items-center gap-8 pt-4 border-t border-zinc-100">
          <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
            <Bed className="size-4" />
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
            <Bath className="size-4" />
            <span>{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
            <Maximize className="size-4" />
            <span>{property.area.toLocaleString()} m²</span>
          </div>
        </div>
      </CardContent>
    </Card>
    </Link>
  )
}
