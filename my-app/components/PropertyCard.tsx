'use client'

import React from 'react'
import Image from 'next/image'
import { Heart, Bed, Bath, Maximize } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Property } from '@/data/mock-properties'

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow group h-full">
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {property.badges.map((badge) => (
            <Badge key={badge} variant="secondary" className="bg-background/80 backdrop-blur-sm text-[10px] font-bold py-0.5 px-2">
              {badge}
            </Badge>
          ))}
        </div>
        
        {/* Favorite Button */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="absolute top-3 right-3 z-10 size-8 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background text-muted-foreground hover:text-red-500 transition-colors"
        >
          <Heart className={`size-4 ${property.isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
        </Button>

        {/* Cover Image */}
        <div className="w-full h-full bg-muted">
          {/* Using a div with background-image for mock if real images aren't available */}
          <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${property.images[0]})` }}>
            <div className="w-full h-full bg-black/5" />
          </div>
        </div>
      </div>

      <CardContent className="p-4 space-y-3">
        <div className="space-y-1">
          <p className="text-xl font-bold">{property.priceDisplay}</p>
          <h3 className="font-medium text-foreground line-clamp-1">{property.title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-1">{property.location}</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Bed className="size-3.5" />
            <span>{property.beds}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Bath className="size-3.5" />
            <span>{property.baths}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Maximize className="size-3.5" />
            <span>{property.area}m²</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function FeaturedPropertyCard({ property }: PropertyCardProps) {
  return (
    <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow group flex flex-col md:flex-row h-full">
      <div className="relative w-full md:w-2/3 aspect-[16/9] md:aspect-auto overflow-hidden">
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          {property.badges.map((badge) => (
            <Badge key={badge} variant="secondary" className="bg-background/80 backdrop-blur-sm text-[10px] font-bold py-1 px-3">
              {badge}
            </Badge>
          ))}
        </div>
        
        {/* Favorite Button */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="absolute top-4 right-4 z-10 size-10 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background text-muted-foreground hover:text-red-500 transition-colors"
        >
          <Heart className={`size-5 ${property.isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
        </Button>

        {/* Cover Image */}
        <div className="w-full h-full bg-muted">
          <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url(${property.images[0]})` }}>
            <div className="w-full h-full bg-black/5" />
          </div>
        </div>
      </div>

      <CardContent className="p-6 md:w-1/3 flex flex-col justify-between space-y-4">
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="text-2xl font-bold tracking-tight">{property.title}</h3>
            <p className="text-muted-foreground">{property.location}</p>
          </div>
          <p className="text-3xl font-bold text-primary">{property.priceDisplay}</p>
        </div>

        <div className="flex items-center gap-8 pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Bed className="size-4" />
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Bath className="size-4" />
            <span>{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Maximize className="size-4" />
            <span>{property.area} m²</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
