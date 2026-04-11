'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Plus, Loader2, User } from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { ManagementPropertyCard } from '@/components/ManagementPropertyCard'
import { fetchPropertiesByOwner } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'
import { Property } from '@/lib/types'
import { Session } from '@supabase/supabase-js'

/**
 * Property Management Dashboard Page
 * Allows users to view and manage their own property listings.
 */
export default function DashboardPropertiesPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      const { data: { session } } = await supabase.auth.getSession()
      setSession(session)
      
      if (session) {
        const props = await fetchPropertiesByOwner(session.user.id)
        setProperties(props)
      }
      setLoading(false)
    }

    loadData()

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
          <h1 className="text-3xl font-bold mb-3 tracking-tight">Panel de Gestión Restringido</h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Inicia sesión para ver y gestionar tus propiedades publicadas.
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
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Mis Propiedades</h1>
            <p className="text-muted-foreground mt-1">Gestiona y haz seguimiento de tus anuncios de propiedades</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/profile">
              <Button variant="outline" className="rounded-full gap-2">
                <User className="size-4" />
                Ver Perfil
              </Button>
            </Link>
            <Button render={<Link href="/dashboard/properties/add" />} nativeButton={false} className="rounded-full gap-2">
              <Plus className="size-4" />
              Anunciar Propiedad
            </Button>
          </div>
        </div>

        {properties.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed border-muted-foreground/20">
            <p className="text-lg font-medium text-muted-foreground mb-4">No tienes ninguna propiedad en venta todavía</p>
            <Button render={<Link href="/dashboard/properties/add" />} nativeButton={false} variant="outline" className="rounded-full">
              Crea tu primer anuncio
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
