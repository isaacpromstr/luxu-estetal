'use client'

import React, { useState, useEffect } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import { useFilter, AdvancedFilters } from '@/lib/filter-context'

/**
 * Filter criteria for properties.
 */
export interface FilterValues {
  priceRange: number[];
  propertyTypes: string[];
  beds: string[];
  advancedFilters: AdvancedFilters;
}

interface FilterModalProps {
  /**
   * Callback function called when filters are applied.
   */
  onApply?: (filters: FilterValues) => void;
}

/**
 * A modal dialog that allows users to filter properties with basic and advanced criteria.
 */
export function FilterModal({ onApply }: FilterModalProps) {
  const { 
    state, 
    setPriceRange: setCtxPriceRange, 
    setBeds: setCtxBeds, 
    setPropertyTypes: setCtxPropertyTypes, 
    setAdvancedFilters: setCtxAdvancedFilters,
    resetFilters 
  } = useFilter()

  const [priceRange, setPriceRange] = useState(state.priceRange)
  const [beds, setBeds] = useState<string[]>(state.beds)
  const [propertyTypes, setPropertyTypes] = useState<string[]>(state.propertyTypes)
  const [advancedFilters, setAdvancedFilters] = useState<AdvancedFilters>(state.advancedFilters)
  const [isOpen, setIsOpen] = useState(false)

  // Sync with context when modal opens
  useEffect(() => {
    if (isOpen) {
      setPriceRange(state.priceRange)
      setBeds(state.beds)
      setPropertyTypes(state.propertyTypes)
      setAdvancedFilters(state.advancedFilters)
    }
  }, [isOpen, state])

  const propertyTypeOptions = ['House', 'Apartment', 'Villa', 'Penthouse']
  const bedOptions = ['1', '2', '3', '4', '5+']
  const amenityOptions = ['Pool', 'Gym', 'Parking', 'Garden', 'Security', 'Wi-Fi']
  const ageOptions = [
    { label: 'Any', value: undefined },
    { label: 'New Construction', value: 'new' },
    { label: 'Under 5 years', value: '5' },
    { label: 'Under 10 years', value: '10' },
    { label: '20+ years', value: '20+' }
  ]

  const toggleOption = (list: string[], setList: (v: string[]) => void, option: string) => {
    if (list.includes(option)) {
      setList(list.filter(i => i !== option))
    } else {
      setList([...list, option])
    }
  }

  const handleApply = () => {
    setCtxPriceRange(priceRange)
    setCtxBeds(beds)
    setCtxPropertyTypes(propertyTypes)
    setCtxAdvancedFilters(advancedFilters)
    
    onApply?.({
      priceRange,
      propertyTypes,
      beds,
      advancedFilters,
    })
    setIsOpen(false)
  }

  const handleReset = () => {
    resetFilters()
    // Explicitly reset local state to match initial filters
    setPriceRange([100000, 5000000])
    setBeds([])
    setPropertyTypes([])
    setAdvancedFilters({
      amenities: [],
    })
    setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        render={
          <Button
            variant="ghost"
            size="sm"
            className="rounded-full gap-2 text-muted-foreground hover:text-foreground"
          >
            <SlidersHorizontal className="size-4" />
            <span>Filters</span>
          </Button>
        }
      />
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Filter Properties</DialogTitle>
          <DialogDescription>
            Refine your search results by adjusting the criteria below.
          </DialogDescription>
        </DialogHeader>

        <div className="py-6 space-y-8">
          {/* Price Range */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Price Range</Label>
              <span className="text-sm text-muted-foreground font-medium">
                ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}
              </span>
            </div>
            <Slider
              defaultValue={[100000, 5000000]}
              value={priceRange}
              max={10000000}
              step={50000}
              onValueChange={(val) => setPriceRange(Array.isArray(val) ? [...val] : [val])}
              className="py-4"
            />
          </div>

          <Separator />

          {/* Property Type */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Property Type</Label>
            <div className="grid grid-cols-2 gap-4">
              {propertyTypeOptions.map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`type-${type}`} 
                    checked={propertyTypes.includes(type)}
                    onCheckedChange={() => toggleOption(propertyTypes, setPropertyTypes, type)}
                  />
                  <label
                    id={`type-${type}-label`}
                    htmlFor={`type-${type}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {type}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Bedrooms */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Bedrooms</Label>
            <div className="flex flex-wrap gap-2">
              {bedOptions.map((option) => (
                <Button
                  key={option}
                  variant={beds.includes(option) ? 'default' : 'outline'}
                  size="sm"
                  className="rounded-full px-4"
                  onClick={() => toggleOption(beds, setBeds, option)}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>

          <Separator />

          {/* Advanced Filters Heading */}
          <h3 className="text-lg font-bold tracking-tight">Advanced Filters</h3>

          {/* School Rating */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">School Rating</Label>
              <span className="text-sm text-muted-foreground font-medium">
                Min: {advancedFilters.schools || 'Any'}
              </span>
            </div>
            <Slider
              defaultValue={[0]}
              value={[advancedFilters.schools || 0]}
              max={10}
              step={1}
              onValueChange={(val) => setAdvancedFilters(prev => ({ ...prev, schools: val[0] }))}
              className="py-2"
            />
          </div>

          {/* Transit Score */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Transit Score</Label>
              <span className="text-sm text-muted-foreground font-medium">
                Min: {advancedFilters.transitScore || 'Any'}
              </span>
            </div>
            <Slider
              defaultValue={[0]}
              value={[advancedFilters.transitScore || 0]}
              max={100}
              step={10}
              onValueChange={(val) => setAdvancedFilters(prev => ({ ...prev, transitScore: val[0] }))}
              className="py-2"
            />
          </div>

          {/* Amenities */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Amenities</Label>
            <div className="grid grid-cols-2 gap-4">
              {amenityOptions.map((amenity) => (
                <div key={amenity} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`amenity-${amenity}`} 
                    checked={advancedFilters.amenities.includes(amenity)}
                    onCheckedChange={() => {
                      const newAmenities = advancedFilters.amenities.includes(amenity)
                        ? advancedFilters.amenities.filter(a => a !== amenity)
                        : [...advancedFilters.amenities, amenity]
                      setAdvancedFilters(prev => ({ ...prev, amenities: newAmenities }))
                    }}
                  />
                  <label
                    htmlFor={`amenity-${amenity}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {amenity}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Building Age */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Building Age</Label>
            <div className="flex flex-wrap gap-2">
              {ageOptions.map((option) => (
                <Button
                  key={option.label}
                  variant={advancedFilters.buildingAge === option.value ? 'default' : 'outline'}
                  size="sm"
                  className="rounded-full px-4"
                  onClick={() => setAdvancedFilters(prev => ({ ...prev, buildingAge: option.value }))}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:justify-between sticky bottom-0 bg-background pt-4 border-t">
          <Button variant="outline" className="rounded-full" onClick={handleReset}>
            Reset
          </Button>
          <Button type="button" className="rounded-full px-8" onClick={handleApply}>
            Apply Filters
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

