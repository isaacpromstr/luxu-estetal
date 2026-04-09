'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import { supabase } from '@/lib/supabase'
import { PropertyForm } from '@/components/PropertyForm'
import { Button } from '@/components/ui/button'
import { Session } from '@supabase/supabase-js'
import { Loader2 } from 'lucide-react'

/**
 * Add Property Page
 * Form to create a new property listing.
 */
export default function AddPropertyPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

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

  if (!session) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container max-w-7xl mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="size-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-3 tracking-tight">Acceso Restringido</h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Debes iniciar sesión para poder añadir nuevas propiedades a nuestro catálogo.
          </p>
          <div className="flex gap-4 justify-center">
            <Button render={<Link href="/login" />} nativeButton={false} className="rounded-full px-8">
              Iniciar Sesión
            </Button>
            <Button variant="outline" render={<Link href="/" />} nativeButton={false} className="rounded-full px-8">
              Volver al Inicio
            </Button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Añadir Nueva Propiedad</h1>
          <p className="text-muted-foreground mt-1">Crea un nuevo anuncio completando el formulario a continuación</p>
        </div>
        
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-100">
          <PropertyForm session={session} />
        </div>
      </main>
    </div>
  )
}
