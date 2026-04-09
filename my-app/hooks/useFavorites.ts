'use client'

import { useState, useEffect, useCallback } from 'react'
import { Property } from '@/lib/types'
import { fetchFavorites, addFavorite, removeFavorite } from '@/lib/api'
import { supabase } from '@/lib/supabase'

export function useFavorites() {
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
        await removeFavorite(userId, propertyId)
        setFavorites(prev => prev.filter(p => p.id !== propertyId))
      } else {
        await addFavorite(userId, propertyId)
        // Optimistically update or re-fetch
        await loadFavorites(userId)
      }
    } catch (error: any) {
      console.error('Error toggling favorite:', {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint,
        error
      })
      alert(`Hubo un error: ${error.message || 'Error desconocido'}. Por favor intenta de nuevo.`)
    }
  }

  const isFavorite = (propertyId: string) => {
    return favorites.some(p => p.id === propertyId)
  }

  return {
    favorites,
    loading,
    toggleFavorite,
    isFavorite,
    refresh: () => userId && loadFavorites(userId),
  }
}
