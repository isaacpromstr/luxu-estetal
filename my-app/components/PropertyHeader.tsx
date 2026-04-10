import React from 'react'
import Link from 'next/link'
import { MapPin, Maximize, Bed, Bath, Car, Calendar } from 'lucide-react'
import { Property } from '@/lib/types'
import { Button } from '@/components/ui/button'

interface PropertyHeaderProps {
  property: Property
}

/**
 * Property header component showing price, address, and key statistics.
 */
export function PropertyHeader({ property }: PropertyHeaderProps) {
  const { priceDisplay, location, stats } = property
  const address = typeof location === 'string' ? location : `${location.address}, ${location.city}, ${location.state}`

  return (
    <div className="space-y-8">
      {/* Price and Address */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-light text-foreground">{priceDisplay}</h1>
          <div className="flex items-center gap-1 text-muted-foreground font-medium">
            <MapPin className="size-4 text-primary" />
            <span>{address}</span>
          </div>
        </div>
        
        <Link href={`/property/${property.id}/schedule`}>
          <Button size="lg" className="h-14 px-8 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold shadow-lg shadow-primary/10 transition-all hover:-translate-y-0.5 active:translate-y-0">
            <Calendar className="mr-2 size-5" />
            Schedule a Viewing
          </Button>
        </Link>
      </div>

      {/* Property Features / Stats */}
      <div className="bg-card p-8 rounded-xl shadow-sm border border-primary/5">
        <h2 className="text-lg font-semibold mb-6 text-foreground">Property Features</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex flex-col items-center justify-center p-4 bg-primary/5 rounded-lg border border-primary/10">
            <div className="flex items-center gap-2 mb-2 text-primary">
              <Maximize className="size-6" />
            </div>
            <span className="text-xl font-bold text-foreground">{stats?.sqm || property.area}</span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Square Meters</span>
          </div>
          
          <div className="flex flex-col items-center justify-center p-4 bg-primary/5 rounded-lg border border-primary/10">
            <Bed className="size-6 mb-2 text-primary" />
            <span className="text-xl font-bold text-foreground">{stats?.bedrooms || property.beds}</span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Bedrooms</span>
          </div>
          
          <div className="flex flex-col items-center justify-center p-4 bg-primary/5 rounded-lg border border-primary/10">
            <Bath className="size-6 mb-2 text-primary" />
            <span className="text-xl font-bold text-foreground">{stats?.bathrooms || property.baths}</span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Bathrooms</span>
          </div>
          
          <div className="flex flex-col items-center justify-center p-4 bg-primary/5 rounded-lg border border-primary/10">
            <Car className="size-6 mb-2 text-primary" />
            <span className="text-xl font-bold text-foreground">{stats?.garage || 0}</span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Garage</span>
          </div>
        </div>
      </div>
    </div>
  )
}
