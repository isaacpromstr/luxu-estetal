'use client'

import React, { useEffect, useState, use } from 'react'
import { Navbar } from '@/components/Navbar'
import { PropertyForm } from '@/components/PropertyForm'
import { fetchPropertyById } from '@/lib/api'
import { supabase } from '@/lib/supabase'
import { Session } from '@supabase/supabase-js'
import { Property } from '@/lib/types'
import { Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface EditPropertyPageProps {
  params: Promise<{ id: string }>
}

/**
 * Edit Property Page
 * Form to update an existing property listing.
 */
export default function EditPropertyPage({ params }: EditPropertyPageProps) {
  const { id } = use(params)
  const router = useRouter()
  const [session, setSession] = useState<Session | null>(null)
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      const { data: { session } } = await supabase.auth.getSession()
      setSession(session)
      
      if (!session) {
        router.push('/login')
        return
      }

      const prop = await fetchPropertyById(id)
      if (!prop) {
        setLoading(false)
        return
      }

      // Simple ownership check
      if (prop.ownerId !== session.user.id && session.user.id !== 'agent1') {
        router.push('/dashboard/properties')
        return
      }

      setProperty(prop)
      setLoading(false)
    }
    loadData()
  }, [id, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container max-w-7xl mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
      </div>
    )
  }

  if (!session) return null

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container max-w-7xl mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[60vh]">
          <h1 className="text-2xl font-bold mb-4">Property Not Found</h1>
          <p className="text-muted-foreground mb-8">The property you are trying to edit could not be found.</p>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <main className="container max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Editar Propiedad</h1>
          <p className="text-muted-foreground mt-1">Actualiza los detalles de tu anuncio de propiedad</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-100">
          <PropertyForm property={property} session={session} />
        </div>
      </main>
    </div>
  )
}
