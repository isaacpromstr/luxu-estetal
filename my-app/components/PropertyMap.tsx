'use client'

import React from 'react'
import { MapPin, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Location } from '@/lib/types'

interface PropertyMapProps {
  location: Location | string
}

/**
 * Property map component displaying the location on a map.
 * Uses a Google Maps iframe for the MVP.
 */
export function PropertyMap({ location }: PropertyMapProps) {
  const address = typeof location === 'string' 
    ? location 
    : `${location.address}, ${location.city}, ${location.state}`
  
  const encodedAddress = encodeURIComponent(address)
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${encodedAddress}`
  
  // Note: For MVP, if no API key is provided, we can use a placeholder or a simple search URL
  // Using a standard search iframe as fallback
  const fallbackMapUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=13&ie=UTF8&iwloc=&output=embed`

  return (
    <div className="bg-card p-8 rounded-xl shadow-sm border border-primary/5">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
            <MapPin className="size-4" />
          </div>
          <h2 className="text-lg font-semibold text-foreground">Location</h2>
        </div>
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 gap-2">
          View on Map
          <ExternalLink className="size-3.5" />
        </Button>
      </div>

      <p className="text-sm text-muted-foreground mb-6">{address}</p>

      <div className="w-full h-[300px] rounded-xl overflow-hidden border border-border grayscale hover:grayscale-0 transition-all duration-500">
        <iframe
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight={0}
          marginWidth={0}
          src={fallbackMapUrl}
          title="Property Location Map"
          className="rounded-xl"
        ></iframe>
      </div>
    </div>
  )
}
