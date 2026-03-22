import React from 'react'
import { Skeleton } from '@/components/ui/skeleton'

/**
 * Loading state skeleton for the property details page.
 */
export default function PropertyDetailsLoading() {
  return (
    <div className="container max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Back button skeleton */}
      <Skeleton className="h-8 w-32 mb-6" />

      {/* Hero / Gallery Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 h-[300px] md:h-[500px]">
        <Skeleton className="md:col-span-2 rounded-2xl" />
        <div className="hidden md:grid md:col-span-2 grid-cols-2 grid-rows-2 gap-4">
          <Skeleton className="rounded-2xl" />
          <Skeleton className="rounded-2xl" />
          <Skeleton className="rounded-2xl" />
          <Skeleton className="rounded-2xl" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <Skeleton className="h-10 w-64" />
                <Skeleton className="h-4 w-48" />
              </div>
              <Skeleton className="h-10 w-32" />
            </div>
          </div>
          
          <Skeleton className="h-px w-full" />
          
          <div className="grid grid-cols-4 gap-6 p-6 bg-muted/30 rounded-2xl">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>

          <div className="space-y-4">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>

        <div className="space-y-6">
          <Skeleton className="h-[500px] w-full rounded-2xl" />
        </div>
      </div>
    </div>
  )
}
