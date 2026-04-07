import React from 'react'
import { Navbar } from '@/components/Navbar'

/**
 * Property Management Dashboard Page
 * Allows users to view and manage their own property listings.
 */
export default async function DashboardPropertiesPage() {
  // Placeholder for properties until fetchPropertiesByOwner is implemented in Task 2
  const properties: any[] = []

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">My Properties</h1>
        </div>

        {properties.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed border-muted-foreground/20">
            <p className="text-lg font-medium text-muted-foreground mb-4">You don't have any properties for sale yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Properties will be mapped here in a later task */}
          </div>
        )}
      </main>
    </div>
  )
}
