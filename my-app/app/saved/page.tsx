'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Loader2, Heart, Search } from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'
import { Property } from '@/lib/types'
import { Session } from '@supabase/supabase-js'
import { fetchFavorites } from '@/lib/api'

/**
 * Saved Homes Page
 * Allows authenticated users to view and manage their favorite properties.
 */
export default function SavedHomesPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [favorites, setFavorites] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      const { data: { session: currentSession } } = await supabase.auth.getSession()
      setSession(currentSession)
      
      if (currentSession) {
        try {
          const props = await fetchFavorites(currentSession.user.id)
          setFavorites(props)
        } catch (error) {
          console.error('Error fetching favorites:', error)
        }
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
          <div className="size-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6">
            <Heart className="size-8" />
          </div>
          <h1 className="text-3xl font-bold mb-3 tracking-tight">Acceso Restringido</h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Inicia sesión para ver y gestionar tus propiedades favoritas.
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
          <h1 className="text-3xl font-bold tracking-tight">Saved Homes</h1>
          <p className="text-muted-foreground mt-1">Tus propiedades favoritas en un solo lugar</p>
        </div>

        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed border-muted-foreground/20 text-center px-4">
            <div className="size-16 bg-muted rounded-full flex items-center justify-center mb-6">
              <Search className="size-8 text-muted-foreground" />
            </div>
            <p className="text-lg font-medium text-foreground mb-2">No tienes favoritos aún</p>
            <p className="text-muted-foreground mb-8 max-w-sm">
              Busca alguna que te guste y guárdala aquí para más tarde.
            </p>
            <Button render={<Link href="/" />} nativeButton={false} className="rounded-full gap-2">
              Explorar Propiedades
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Properties will be listed here in the next task */}
            <p>Favorites list coming soon...</p>
          </div>
        )}
      </main>
    </div>
  )
}
