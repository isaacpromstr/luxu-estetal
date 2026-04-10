import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Bed, Bath, Maximize, MapPin, Share2, Heart, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { fetchPropertyById } from '@/lib/api'
import { PropertyDescription } from '@/components/PropertyDescription'
import { AgentCard } from '@/components/AgentCard'
import { AmenitiesGrid } from '@/components/AmenitiesGrid'
import { PropertyMap } from '@/components/PropertyMap'

interface PropertyPageProps {
  params: Promise<{ id: string }>
}

/**
 * Generates dynamic metadata for the property details page.
 */
export async function generateMetadata({ params }: PropertyPageProps) {
  const { id } = await params
  const property = await fetchPropertyById(id)

  if (!property) {
    return {
      title: 'Property Not Found | LuxeEstate',
      description: 'The property you are looking for does not exist or has been removed.',
    }
  }

  return {
    title: `${property.title} | LuxeEstate`,
    description: property.description,
  }
}

/**
 * Property details page showing full info, image gallery, and contact options.
 */
export default async function PropertyDetailsPage({ params }: PropertyPageProps) {
  const { id } = await params
  const property = await fetchPropertyById(id)

  if (!property) {
    notFound()
  }

  const locationString = typeof property.location === 'string' ? property.location : `${property.location.city}, ${property.location.state}`

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8">
      {/* Back button */}
      <Link href="/">
        <Button variant="ghost" className="mb-6 -ml-2 gap-2 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" />
          Back to Listings
        </Button>
      </Link>

      {/* Hero / Gallery Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 h-[300px] md:h-[500px]">
        {/* Main large image */}
        <div className="md:col-span-2 relative rounded-2xl overflow-hidden group">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority
          />
        </div>

        {/* Side grid of images */}
        <div className="hidden md:grid md:col-span-2 grid-cols-2 grid-rows-2 gap-4">
          {property.images.slice(1, 5).map((image, idx) => (
            <div key={idx} className="relative rounded-2xl overflow-hidden group">
              <Image
                src={image}
                alt={`${property.title} - view ${idx + 2}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
          {/* If there are more than 5 images, show a "more" overlay on the last one */}
          {property.images.length > 5 && (
             <div className="relative rounded-2xl overflow-hidden bg-black/40 flex items-center justify-center text-white font-medium cursor-pointer">
                <span>+{property.images.length - 4} more</span>
             </div>
          )}
          {/* Placeholder images if less than 5 are provided to maintain grid layout */}
          {Array.from({ length: Math.max(0, 4 - (property.images.length - 1)) }).map((_, idx) => (
            <div key={`placeholder-${idx}`} className="bg-muted rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Property Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header Info */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {property.badges.map(badge => (
                <Badge key={badge} variant="secondary" className="rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                  {badge}
                </Badge>
              ))}
              <Badge variant="outline" className="rounded-full">{property.category}</Badge>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">{property.title}</h1>
                <div className="flex items-center text-muted-foreground gap-1">
                  <MapPin className="size-4" />
                  <span>{typeof property.location === 'string' ? property.location : `${property.location.address}, ${property.location.city}, ${property.location.state}`}</span>
                </div>
              </div>
              <div className="text-right flex flex-col items-end gap-3">
                <div>
                  <div className="text-3xl font-bold text-primary">{property.priceDisplay}</div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {property.category === 'Rent' ? 'per month' : 'total price'}
                  </div>
                </div>
                
                <Link href={`/property/${id}/schedule`}>
                  <Button className="rounded-full h-12 px-6 gap-2 font-bold shadow-lg shadow-primary/20 bg-primary hover:bg-primary-dark">
                    <Calendar className="size-4" />
                    Schedule a Viewing
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <Separator />

          {/* Key Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 bg-muted/30 rounded-2xl">
            <div className="flex flex-col items-center justify-center gap-1">
              <Bed className="size-5 text-primary" />
              <span className="font-bold">{property.beds}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Bedrooms</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1">
              <Bath className="size-5 text-primary" />
              <span className="font-bold">{property.baths}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Bathrooms</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1">
              <Maximize className="size-5 text-primary" />
              <span className="font-bold">{property.area}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">sqft area</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1">
              <MapPin className="size-5 text-primary" />
              <span className="font-bold">{property.propertyType}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Type</span>
            </div>
          </div>

          {/* Description */}
          <PropertyDescription description={property.description} />

          {/* Amenities */}
          <AmenitiesGrid amenities={property.amenities} />

          {/* Map */}
          <PropertyMap location={property.location} />
        </div>

        {/* Right Column: Contact Card */}
        <div className="space-y-6">
          <AgentCard agent={property.agent} />

          <Card className="p-6 sticky top-8 shadow-xl border-foreground/5 bg-card/50 backdrop-blur-sm">
            <h3 className="text-xl font-bold mb-6">Interested in this property?</h3>
            
            <form className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="name">Full Name</label>
                <input 
                  id="name" 
                  className="w-full px-4 py-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                  placeholder="Your Name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="email">Email Address</label>
                <input 
                  id="email" 
                  type="email" 
                  className="w-full px-4 py-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                  placeholder="your@email.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  className="w-full px-4 py-2.5 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none" 
                  placeholder="I'm interested in learning more about this property..."
                />
              </div>
              <Button className="w-full rounded-full h-12 text-base font-bold shadow-lg shadow-primary/25">
                Send Inquiry
              </Button>
            </form>
            
            <Separator className="my-6" />
            
            <div className="flex gap-4">
              <Button variant="outline" className="flex-1 rounded-full gap-2">
                <Heart className="size-4" />
                Save
              </Button>
              <Button variant="outline" className="flex-1 rounded-full gap-2">
                <Share2 className="size-4" />
                Share
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
