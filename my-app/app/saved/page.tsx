'use client'

import React, { useEffect, useState, useMemo } from 'react'
import Link from 'next/link'
import { Loader2, Heart, Search, LayoutGrid, List, SlidersHorizontal } from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'
import { Property } from '@/lib/types'
import { Session } from '@supabase/supabase-js'
import { fetchFavorites } from '@/lib/api'
import { PropertyCard } from '@/components/PropertyCard'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

/**
 * Saved Homes Page
 * Allows authenticated users to view and manage their favorite properties.
 */
export default function SavedHomesPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [favorites, setFavorites] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [activeFilter, setActiveFilter] = useState<'All' | 'Buy' | 'Rent'>('All')
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc'>('newest')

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

  // Filtering and Sorting
  const filteredAndSortedFavorites = useMemo(() => {
    let result = [...favorites]

    // Filter
    if (activeFilter !== 'All') {
      result = result.filter(p => p.category === activeFilter)
    }

    // Sort
    if (sortBy === 'price_asc') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price_desc') {
      result.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'newest') {
      // Assuming createdAt is ISO string, sort by it descending
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }

    return result
  }, [favorites, activeFilter, sortBy])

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
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Saved Homes</h1>
            <p className="text-muted-foreground mt-1">Tus propiedades favoritas en un solo lugar</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Sorting */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="size-4 text-muted-foreground" />
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-muted text-sm font-medium rounded-full px-4 h-10 outline-none border-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer pr-8 bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1.25rem] bg-[right_0.5rem_center] bg-no-repeat"
                aria-label="sort by"
              >
                <option value="newest">Más reciente</option>
                <option value="price_asc">Precio: Menor a Mayor</option>
                <option value="price_desc">Precio: Mayor a Menor</option>
              </select>
            </div>

            {/* Filter Tabs */}
            <Tabs 
              value={activeFilter} 
              onValueChange={(v) => setActiveFilter(v as any)}
              className="w-auto"
            >
              <TabsList className="bg-muted rounded-full p-1 h-10">
                <TabsTrigger value="All" className="rounded-full px-6 text-sm font-medium data-[state=active]:bg-background data-[state=active]:text-foreground">Todos</TabsTrigger>
                <TabsTrigger value="Buy" className="rounded-full px-6 text-sm font-medium data-[state=active]:bg-background data-[state=active]:text-foreground" aria-label="buy">Venta</TabsTrigger>
                <TabsTrigger value="Rent" className="rounded-full px-6 text-sm font-medium data-[state=active]:bg-background data-[state=active]:text-foreground" aria-label="rent">Renta</TabsTrigger>
              </TabsList>
            </Tabs>

            {/* View Toggle */}
            <div className="flex items-center bg-muted rounded-full p-1 h-10 border border-transparent">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setViewMode('grid')}
                className={`rounded-full size-8 p-0 ${viewMode === 'grid' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-transparent'}`}
                aria-label="grid view"
              >
                <LayoutGrid className="size-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setViewMode('list')}
                className={`rounded-full size-8 p-0 ${viewMode === 'list' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-transparent'}`}
                aria-label="list view"
              >
                <List className="size-4" />
              </Button>
            </div>
          </div>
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
          <>
            {filteredAndSortedFavorites.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-muted-foreground">No hay propiedades en esta categoría.</p>
                <Button variant="link" onClick={() => setActiveFilter('All')}>Ver todos</Button>
              </div>
            ) : (
              <div className={
                viewMode === 'grid' 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" 
                  : "flex flex-col gap-6"
              }>
                {filteredAndSortedFavorites.map((property) => (
                  <div key={property.id} className={viewMode === 'list' ? "w-full max-w-4xl mx-auto" : ""}>
                    <PropertyCard property={property} />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
