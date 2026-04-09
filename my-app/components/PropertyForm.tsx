'use client'

import React, { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { ImagePlus, X, Loader2 } from 'lucide-react'
import { createProperty, updateProperty, uploadImages, Property } from '@/lib/api'
import { Session } from '@supabase/supabase-js'

// Define validation schema
const propertySchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters').max(100),
  price: z.preprocess((val) => Number(val), z.number().min(1, 'Price must be at least 1')),
  area: z.preprocess((val) => Number(val), z.number().min(1, 'Area must be at least 1')),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  propertyType: z.enum(['House', 'Apartment', 'Villa', 'Penthouse', 'Condo']),
  category: z.enum(['Buy', 'Rent']),
  beds: z.preprocess((val) => Number(val), z.number().min(0)),
  baths: z.preprocess((val) => Number(val), z.number().min(0)),
})

type PropertyFormData = z.infer<typeof propertySchema>

interface PropertyFormProps {
  property?: Property
  session?: Session | null
}

/**
 * Property Form Component
 * Handles input for property basic info, location, features, and images.
 */
export function PropertyForm({ property, session }: PropertyFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isEditMode = !!property
  
  // Amenities & Images State (kept separate from react-hook-form for simplicity with complex types)
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(
    property?.amenities?.map(a => a.name) || []
  )
  const [images, setImages] = useState<File[]>([])
  const [imagePreviews, setImagePreviews] = useState<string[]>(property?.images || [])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<PropertyFormData>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      title: property?.title || '',
      price: property?.price || 0,
      area: property?.area || 0,
      description: property?.description || '',
      address: typeof property?.location === 'object' ? property?.location.address : property?.location || '',
      city: typeof property?.location === 'object' ? property?.location.city : '',
      propertyType: property?.propertyType || 'House',
      category: property?.category || 'Buy',
      beds: property?.beds || 1,
      baths: property?.baths || 1,
    },
  })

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

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    setImages(prev => [...prev, ...files])

    const newPreviews = files.map(file => URL.createObjectURL(file))
    setImagePreviews(prev => [...prev, ...newPreviews])
  }

  const removeImage = (index: number) => {
    const existingImagesCount = (property?.images?.length || 0)
    
    if (index >= existingImagesCount) {
      const newImageIndex = index - existingImagesCount
      setImages(prev => prev.filter((_, i) => i !== newImageIndex))
    }
    
    setImagePreviews(prev => {
      if (prev[index].startsWith('blob:')) {
        URL.revokeObjectURL(prev[index])
      }
      return prev.filter((_, i) => i !== index)
    })
  }

  const onSubmit = async (data: PropertyFormData) => {
    setIsSubmitting(true)

    try {
      // 1. Upload new images first
      let newImageUrls: string[] = []
      if (images.length > 0) {
        newImageUrls = await uploadImages(images)
      }

      // 2. Combine with existing images that weren't removed
      const finalImages = [
        ...imagePreviews.filter(url => !url.startsWith('blob:')),
        ...newImageUrls
      ]

      // 3. Prepare property data
      const propertyData: Partial<Property> = {
        title: data.title,
        price: data.price,
        area: data.area,
        description: data.description,
        location: {
          address: data.address,
          city: data.city,
          state: typeof property?.location === 'object' ? property?.location.state : '',
        },
        propertyType: data.propertyType,
        category: data.category,
        beds: data.beds,
        baths: data.baths,
        images: finalImages,
        amenities: selectedAmenities.map(name => ({ id: name.toLowerCase().replace(/ /g, '-'), name })),
        ownerId: session?.user?.id, // Explicitly pass the current user's ID
      }

      // 4. Save to database
      if (isEditMode && property?.id) {
        await updateProperty(property.id, propertyData)
      } else {
        await createProperty(propertyData)
      }

      // 5. Redirect to dashboard
      router.push('/dashboard/properties')
      router.refresh()
    } catch (error) {
      console.error('Error saving property:', error)
      alert(`Failed to ${isEditMode ? 'update' : 'create'} property. Please try again.`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Basic Information Section */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold border-b pb-2">Basic Information</h2>
        
        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-2">
            <Label htmlFor="title">Property Title</Label>
            <Input 
              id="title" 
              placeholder="Enter property title" 
              {...register('title')}
              aria-invalid={!!errors.title}
            />
            {errors.title && <p className="text-sm text-red-500 font-medium">{errors.title.message}</p>}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="price">Price ($)</Label>
              <Input 
                id="price" 
                type="number" 
                placeholder="e.g. 500000" 
                {...register('price')}
                aria-invalid={!!errors.price}
              />
              {errors.price && <p className="text-sm text-red-500 font-medium">{errors.price.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="area">Area (m²)</Label>
              <Input 
                id="area" 
                type="number" 
                placeholder="e.g. 150" 
                {...register('area')}
                aria-invalid={!!errors.area}
              />
              {errors.area && <p className="text-sm text-red-500 font-medium">{errors.area.message}</p>}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <textarea 
              id="description" 
              className={`flex min-h-[120px] w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300 ${errors.description ? 'border-red-500 focus-visible:ring-red-500' : ''}`} 
              placeholder="Describe your property"
              {...register('description')}
            />
            {errors.description && <p className="text-sm text-red-500 font-medium">{errors.description.message}</p>}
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
              {...register('address')}
              aria-invalid={!!errors.address}
            />
            {errors.address && <p className="text-sm text-red-500 font-medium">{errors.address.message}</p>}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input 
              id="city" 
              placeholder="e.g. New York" 
              {...register('city')}
              aria-invalid={!!errors.city}
            />
            {errors.city && <p className="text-sm text-red-500 font-medium">{errors.city.message}</p>}
          </div>
        </div>
      </section>

      {/* Categorization & Features Section */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold border-b pb-2">Categorization & Features</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
            <Label htmlFor="propertyType">Property Type</Label>
            <select 
              id="propertyType"
              className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:focus:ring-zinc-300"
              {...register('propertyType')}
            >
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
              {...register('category')}
            >
              <option value="Buy">Buy</option>
              <option value="Rent">Rent</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="beds">Bedrooms</Label>
            <Input 
              id="beds" 
              type="number" 
              min="0"
              {...register('beds')}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="baths">Bathrooms</Label>
            <Input 
              id="baths" 
              type="number" 
              min="0"
              step="0.5"
              {...register('baths')}
            />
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

      {/* Image Upload Section */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold border-b pb-2">Property Images</h2>
        
        <div className="space-y-4">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-zinc-200 rounded-3xl p-12 flex flex-col items-center justify-center cursor-pointer hover:bg-zinc-50 transition-colors group"
          >
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleImageChange}
              multiple 
              accept="image/*" 
              className="hidden" 
            />
            <div className="size-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
              <ImagePlus className="size-6" />
            </div>
            <p className="text-lg font-semibold">Upload Images</p>
            <p className="text-sm text-muted-foreground mt-1">JPG, PNG or WebP up to 5MB</p>
          </div>

          {imagePreviews.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-6">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="relative aspect-square rounded-2xl overflow-hidden group border border-zinc-100">
                  <img 
                    src={preview} 
                    alt={`Preview ${index}`} 
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 size-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-zinc-900 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="flex justify-end pt-4">
        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="rounded-full px-12 h-12 text-base font-bold shadow-lg shadow-primary/25 disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Saving...
            </>
          ) : (
            'Save Property'
          )}
        </Button>
      </div>
    </form>
  )
}
