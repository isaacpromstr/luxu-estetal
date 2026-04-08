'use client'

import React from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

/**
 * Property Form Component
 * Handles input for property basic info, location, features, and images.
 */
export function PropertyForm() {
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

      <div className="flex justify-end pt-4">
        <Button type="submit" className="rounded-full px-12 h-12 text-base font-bold">
          Save Property
        </Button>
      </div>
    </form>
  )
}
