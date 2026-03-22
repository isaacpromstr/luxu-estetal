'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

/**
 * Error boundary component for the property details page.
 */
export default function PropertyDetailsError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="container max-w-7xl mx-auto px-4 py-32 flex flex-col items-center justify-center text-center space-y-6">
      <div className="bg-destructive/10 p-4 rounded-full">
        <svg
          className="size-12 text-destructive"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </div>
      
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Something went wrong</h1>
        <p className="text-muted-foreground max-w-md">
          We encountered an error while trying to load the property details. 
          This might be a temporary issue.
        </p>
      </div>

      <div className="flex gap-4">
        <Button onClick={() => reset()} className="px-8 rounded-full">
          Try again
        </Button>
        <Button variant="outline" className="px-8 rounded-full" onClick={() => window.location.href = '/'}>
          Go back home
        </Button>
      </div>
    </div>
  )
}
