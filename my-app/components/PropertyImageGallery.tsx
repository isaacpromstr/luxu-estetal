'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Grid2X2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface PropertyImageGalleryProps {
  images: string[]
  title: string
  badges?: string[]
}

/**
 * Image gallery component for the property details page.
 * Features a large main image and a horizontal strip of thumbnails.
 */
export function PropertyImageGallery({ images, title, badges = [] }: PropertyImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0)

  if (!images || images.length === 0) {
    return <div className="aspect-[16/10] bg-muted rounded-xl flex items-center justify-center">No images available</div>
  }

  return (
    <div className="space-y-4">
      {/* Main Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-sm group">
        <Image
          src={images[selectedImage]}
          alt={title}
          fill
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          priority
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {badges.map((badge, idx) => (
            <span 
              key={idx} 
              className={cn(
                "text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm",
                badge.toLowerCase() === 'premium' ? "bg-primary text-white" : "bg-white/90 backdrop-blur text-foreground"
              )}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* View All Photos Button (Placeholder action) */}
        <Button 
          variant="secondary" 
          className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-foreground px-4 py-2 rounded-lg text-sm font-medium shadow-lg backdrop-blur transition-all flex items-center gap-2 border-none"
        >
          <Grid2X2 className="size-4" />
          View All Photos
        </Button>
      </div>

      {/* Thumbnails Strip */}
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 snap-x">
        {images.map((image, idx) => (
          <div 
            key={idx}
            onClick={() => setSelectedImage(idx)}
            className={cn(
              "flex-none w-48 aspect-[4/3] rounded-lg overflow-hidden cursor-pointer transition-all snap-start border-2",
              selectedImage === idx ? "border-primary ring-2 ring-primary/20" : "border-transparent opacity-70 hover:opacity-100"
            )}
          >
            <Image
              src={image}
              alt={`${title} - view ${idx + 1}`}
              width={200}
              height={150}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
