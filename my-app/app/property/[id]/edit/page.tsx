import React from 'react'
import { notFound, redirect } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import { PropertyForm } from '@/components/PropertyForm'
import { fetchPropertyById } from '@/lib/api'
import { supabase } from '@/lib/supabase'

interface EditPropertyPageProps {
  params: Promise<{ id: string }>
}

/**
 * Edit Property Page
 * Form to update an existing property listing.
 */
export default async function EditPropertyPage({ params }: EditPropertyPageProps) {
  const { id } = await params
  
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    redirect('/login')
  }

  const property = await fetchPropertyById(id)

  if (!property) {
    notFound()
  }

  // Simple ownership check
  if (property.ownerId !== session.user.id && session.user.id !== 'agent1') {
    redirect('/dashboard/properties')
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <main className="container max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Edit Property</h1>
          <p className="text-muted-foreground mt-1">Update your property listing details</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-100">
          <PropertyForm property={property} />
        </div>
      </main>
    </div>
  )
}
