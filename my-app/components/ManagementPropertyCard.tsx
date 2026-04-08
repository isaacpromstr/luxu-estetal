import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Bed, Bath, Maximize, Edit, Trash2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Property } from '@/lib/types'

interface ManagementPropertyCardProps {
  property: Property
}

export function ManagementPropertyCard({ property }: ManagementPropertyCardProps) {
  const locationText = typeof property.location === 'string' 
    ? property.location 
    : `${property.location.address}, ${property.location.city}`

  return (
    <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow group h-full bg-white rounded-2xl">
      <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl">
        {/* Badges - Top Left */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-[10px] font-bold py-1 px-3 text-foreground rounded-full">
            {property.propertyType}
          </Badge>
          <Badge className="bg-primary/90 text-white text-[10px] font-bold py-1 px-3 border-none rounded-md">
            {property.category === 'Buy' ? 'FOR SALE' : 'FOR RENT'}
          </Badge>
        </div>

        {/* Cover Image */}
        <div className="w-full h-full bg-muted">
          <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url(${property.images[0]})` }}>
            <div className="w-full h-full bg-black/5" />
          </div>
        </div>
      </div>

      <CardContent className="p-4 space-y-4">
        <div className="space-y-1">
          <p className="text-lg font-bold text-foreground">{property.priceDisplay}</p>
          <h3 className="font-semibold text-foreground text-base line-clamp-1">{property.title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-1">{locationText}</p>
        </div>

        <div className="flex items-center justify-between py-2 border-y border-zinc-100">
          <div className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
            <Bed className="size-3.5" />
            <span>{property.beds}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
            <Bath className="size-3.5" />
            <span>{property.baths}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
            <Maximize className="size-3.5" />
            <span>{property.area} m²</span>
          </div>
        </div>

        {/* Management Actions */}
        <div className="flex items-center gap-2 pt-1">
          <Button render={<Link href={`/property/${property.id}/edit`} />} nativeButton={false} className="flex-1 h-11 md:h-9 rounded-lg gap-2 text-xs font-bold">
            <Edit className="size-3.5" />
            Edit
          </Button>
          <Button variant="outline" className="h-11 w-11 md:h-9 md:w-9 rounded-lg p-0 text-muted-foreground hover:text-red-500 hover:bg-red-50 transition-colors">
            <Trash2 className="size-4" />
            <span className="sr-only">Delete</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
