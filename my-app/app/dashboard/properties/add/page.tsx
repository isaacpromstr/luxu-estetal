import React from 'react'
import { Navbar } from '@/components/Navbar'
import { supabase } from '@/lib/supabase'

/**
 * Add Property Page
 * Form to create a new property listing.
 */
export default async function AddPropertyPage() {
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container max-w-7xl mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[60vh]">
          <h1 className="text-2xl font-bold mb-4">Unauthorized Access</h1>
          <p className="text-muted-foreground mb-8">You must be logged in to access this page.</p>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Add New Property</h1>
          <p className="text-muted-foreground mt-1">Create a new listing by filling out the form below</p>
        </div>
        
        {/* Property form will be implemented here */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-100">
           {/* Form content placeholder */}
        </div>
      </main>
    </div>
  )
}
