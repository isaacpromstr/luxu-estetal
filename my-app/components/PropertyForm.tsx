'use client'

import React, { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

/**
 * Property Form Component
 * Handles input for property basic info, location, features, and images.
 */
export function PropertyForm() {
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])

  const amenitiesOptions = [
    'Gym', 'Pool', 'Spa', 'Parking', 'Backyard', 
    'Play Area', 'Smart Home', 'High-Speed Internet', 
    'Heating', 'AC', 'Security System'
  ]

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) 
        ? prev.filter(a => a !== amenity) 
        : [...prev, amenity]
    )
  }

  return (
    <form className="space-y-8">
      {/* Basic Information Section */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold border-b pb-2">Basic Information</h2>
        
        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-2">
            <Label htmlFor="title">Property Title</Label>
            <Input 
              id="title" 
              placeholder="Enter property title" 
              required 
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="price">Price ($)</Label>
              <Input 
                id="price" 
                type="number" 
                placeholder="e.g. 500000" 
                required 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="area">Area (m²)</Label>
              <Input 
                id="area" 
                type="number" 
                placeholder="e.g. 150" 
                required 
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <textarea 
              id="description" 
              className="flex min-h-[120px] w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300" 
              placeholder="Describe your property"
              required
            />
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold border-b pb-2">Location</h2>
        
        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input 
              id="address" 
              placeholder="Enter full address" 
              required 
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input 
              id="city" 
              placeholder="e.g. New York" 
              required 
            />
          </div>
        </div>
      </section>

      {/* Categorization Section */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold border-b pb-2">Categorization</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="propertyType">Property Type</Label>
            <select 
              id="propertyType"
              className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:focus:ring-zinc-300"
              required
            >
              <option value="">Select type</option>
              <option value="House">House</option>
              <option value="Apartment">Apartment</option>
              <option value="Villa">Villa</option>
              <option value="Penthouse">Penthouse</option>
              <option value="Condo">Condo</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <select 
              id="category"
              className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:focus:ring-zinc-300"
              required
            >
              <option value="">Select category</option>
              <option value="Buy">Buy</option>
              <option value="Rent">Rent</option>
            </select>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold border-b pb-2">Amenities</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {amenitiesOptions.map((amenity) => (
            <div key={amenity} className="flex items-center space-x-3 bg-zinc-50 p-3 rounded-xl border border-zinc-100 hover:border-zinc-200 transition-colors">
              <Checkbox 
                id={`amenity-${amenity}`} 
                checked={selectedAmenities.includes(amenity)}
                onCheckedChange={() => toggleAmenity(amenity)}
              />
              <Label 
                htmlFor={`amenity-${amenity}`}
                className="text-sm font-medium leading-none cursor-pointer select-none"
              >
                {amenity}
              </Label>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-end pt-4">
        <Button type="submit" className="rounded-full px-12 h-12 text-base font-bold">
          Save Property
        </Button>
      </div>
    </form>
  )
}
