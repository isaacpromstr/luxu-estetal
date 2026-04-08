import React from 'react'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { ManagementPropertyCard } from '@/components/ManagementPropertyCard'
import { fetchPropertiesByOwner } from '@/lib/api'
import { Button } from '@/components/ui/button'

/**
 * Property Management Dashboard Page
 * Allows users to view and manage their own property listings.
 */
export default async function DashboardPropertiesPage() {
  // In a real app, we would get the user ID from the session
  const currentUserId = 'agent1' 
  const properties = await fetchPropertiesByOwner(currentUserId)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My Properties</h1>
            <p className="text-muted-foreground mt-1">Manage and track your property listings</p>
          </div>
          <Button render={<Link href="/dashboard/properties/add" />} nativeButton={false} className="rounded-full gap-2">
            <Plus className="size-4" />
            List a Property
          </Button>
        </div>

        {properties.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed border-muted-foreground/20">
            <p className="text-lg font-medium text-muted-foreground mb-4">You don't have any properties for sale yet</p>
            <Button render={<Link href="/dashboard/properties/add" />} nativeButton={false} variant="outline" className="rounded-full">
              Create your first listing
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <ManagementPropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
