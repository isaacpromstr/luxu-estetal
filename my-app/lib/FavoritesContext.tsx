'use client'

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import { Property } from '@/lib/types'
import { fetchFavorites, addFavorite, removeFavorite } from '@/lib/api'
import { supabase } from '@/lib/supabase'

interface FavoritesContextType {
  favorites: Property[]
  loading: boolean
  toggleFavorite: (propertyId: string) => Promise<void>
  isFavorite: (propertyId: string) => boolean
  refresh: () => Promise<void>
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [userId, setUserId] = useState<string | null>(null)

  const loadFavorites = useCallback(async (uid: string) => {
    try {
      setLoading(true)
      const data = await fetchFavorites(uid)
      setFavorites(data)
    } catch (error) {
      console.error('Error loading favorites:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    async function getSession() {
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.user) {
        setUserId(session.user.id)
        loadFavorites(session.user.id)
      } else {
        setLoading(false)
      }
    }

    getSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUserId(session.user.id)
        loadFavorites(session.user.id)
      } else {
        setUserId(null)
        setFavorites([])
        setLoading(false)
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [loadFavorites])

  const toggleFavorite = async (propertyId: string) => {
    if (!userId) {
      alert('Debes iniciar sesión para guardar favoritos.')
      return
    }

    // Basic UUID validation to prevent API errors with mock data
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    if (!uuidRegex.test(propertyId)) {
      console.warn('Cannot favorite mock property with invalid UUID:', propertyId)
      alert(`ID de propiedad inválido: ${propertyId}. Esta es una propiedad de prueba.`)
      return
    }

    const isFav = favorites.some(p => p.id === propertyId)

    try {
      if (isFav) {
        // Optimistic update
        setFavorites(prev => prev.filter(p => p.id !== propertyId))
        await removeFavorite(userId, propertyId)
      } else {
        await addFavorite(userId, propertyId)
        // Re-fetch to get the full property object
        await loadFavorites(userId)
      }
    } catch (error: unknown) {
      console.error('Error toggling favorite:', error)
      // Rollback optimistic update if needed or just re-fetch
      if (userId) await loadFavorites(userId)
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
      alert(`Hubo un error: ${errorMessage}.`)
    }
  }

  const isFavorite = (propertyId: string) => {
    return favorites.some(p => p.id === propertyId)
  }

  const refresh = async () => {
    if (userId) await loadFavorites(userId)
  }

  return (
    <FavoritesContext.Provider value={{ favorites, loading, toggleFavorite, isFavorite, refresh }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider')
  }
  return context
}
