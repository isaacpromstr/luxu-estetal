'use client'

import { useFavorites as useFavoritesContext } from '@/lib/FavoritesContext'

/**
 * Custom hook to manage favorites globally via context.
 * Re-exports from FavoritesContext to maintain backward compatibility.
 */
export function useFavorites() {
  return useFavoritesContext()
}
