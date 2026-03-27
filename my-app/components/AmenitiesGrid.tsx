'use client'

import React from 'react'
import { 
  Wifi, 
  Wind, 
  Waves, 
  Car, 
  Dog, 
  Gamepad2, 
  ShieldCheck, 
  Thermometer, 
  Sparkles,
  Zap,
  Flame,
  Key
} from 'lucide-react'
import type { Amenity } from '@/lib/types'

interface AmenitiesGridProps {
  amenities: Amenity[]
}

const iconMap: Record<string, React.ReactNode> = {
  wifi: <Wifi className="size-5" />,
  ac: <Wind className="size-5" />,
  pool: <Waves className="size-5" />,
  parking: <Car className="size-5" />,
  pets: <Dog className="size-5" />,
  gym: <Gamepad2 className="size-5" />,
  security: <ShieldCheck className="size-5" />,
  heating: <Thermometer className="size-5" />,
  smarthome: <Zap className="size-5" />,
  cleaning: <Sparkles className="size-5" />,
  fire: <Flame className="size-5" />,
  entry: <Key className="size-5" />
}

/**
 * Grid component to display property amenities with icons.
 */
export function AmenitiesGrid({ amenities }: AmenitiesGridProps) {
  return (
    <div className="bg-card p-8 rounded-xl shadow-sm border border-primary/5">
      <h2 className="text-lg font-semibold mb-6 text-foreground">Amenities</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
        {amenities.map((amenity) => (
          <div key={amenity.id} className="flex items-center gap-3">
            <div className="size-10 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
              {iconMap[amenity.icon || ''] || <Sparkles className="size-5" />}
            </div>
            <span className="text-sm font-medium text-muted-foreground">
              {amenity.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
