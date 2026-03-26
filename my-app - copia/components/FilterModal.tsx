'use client'

import React, { useState } from 'react'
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

/**
 * Filter criteria for properties.
 */
export interface FilterValues {
  priceRange: number[];
  propertyTypes: string[];
  beds: string[];
}

interface FilterModalProps {
  /**
   * Callback function called when filters are applied.
   */
  onApply?: (filters: FilterValues) => void;
}

/**
 * A modal dialog that allows users to filter properties by price, type, and bedrooms.
 */
export function FilterModal({ onApply }: FilterModalProps) {
  const [priceRange, setPriceRange] = useState([100000, 5000000])
  const [beds, setBeds] = useState<string[]>([])
  const [propertyTypes, setPropertyTypes] = useState<string[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const propertyTypeOptions = ['House', 'Apartment', 'Villa', 'Penthouse']
  const bedOptions = ['1', '2', '3', '4', '5+']

  const toggleOption = (list: string[], setList: (v: string[]) => void, option: string) => {
    if (list.includes(option)) {
      setList(list.filter(i => i !== option))
    } else {
      setList([...list, option])
    }
  }

  const handleApply = () => {
    onApply?.({
      priceRange,
      propertyTypes,
      beds,
    })
    setIsOpen(false)
  }

  const handleReset = () => {
    setPriceRange([100000, 5000000])
    setBeds([])
    setPropertyTypes([])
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
      <DialogContent className="sm:max-w-[425px]">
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
        </div>

        <DialogFooter className="gap-2">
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

