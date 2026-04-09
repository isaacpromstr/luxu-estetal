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
    if (!userId) return

    const isFav = favorites.some(p => p.id === propertyId)

    try {
      if (isFav) {
        await removeFavorite(userId, propertyId)
        setFavorites(prev => prev.filter(p => p.id !== propertyId))
      } else {
        await addFavorite(userId, propertyId)
        // In a real app, we'd probably want to fetch the property details to add it to the list
        // Or just let the page re-render if it's already there.
        // For now, we'll just re-fetch the whole list to be safe and simple.
        await loadFavorites(userId)
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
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
