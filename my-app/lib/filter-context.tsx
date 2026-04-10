'use client'

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react'

export interface AdvancedFilters {
  schools?: number; // min rating
  transitScore?: number; // min score
  amenities: string[];
  buildingAge?: string; // 'new', '5', '10', '20+'
}

export interface FilterState {
  searchQuery: string;
  category: 'All' | 'Buy' | 'Rent';
  priceRange: number[];
  beds: string[];
  propertyTypes: string[];
  advancedFilters: AdvancedFilters;
}

interface FilterContextType {
  state: FilterState;
  setQuery: (query: string) => void;
  setCategory: (category: FilterState['category']) => void;
  setPriceRange: (range: number[]) => void;
  setBeds: (beds: string[]) => void;
  setPropertyTypes: (types: string[]) => void;
  setAdvancedFilters: (filters: Partial<AdvancedFilters>) => void;
  resetFilters: () => void;
}

const initialFilters: FilterState = {
  searchQuery: '',
  category: 'All',
  priceRange: [100000, 5000000],
  beds: [],
  propertyTypes: [],
  advancedFilters: {
    amenities: [],
  },
}

const FilterContext = createContext<FilterContextType | undefined>(undefined)

export function FilterProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FilterState>(initialFilters)

  const setQuery = useCallback((searchQuery: string) => {
    setState((prev) => ({ ...prev, searchQuery }))
  }, [])

  const setCategory = useCallback((category: FilterState['category']) => {
    setState((prev) => ({ ...prev, category }))
  }, [])

  const setPriceRange = useCallback((priceRange: number[]) => {
    setState((prev) => ({ ...prev, priceRange }))
  }, [])

  const setBeds = useCallback((beds: string[]) => {
    setState((prev) => ({ ...prev, beds }))
  }, [])

  const setPropertyTypes = useCallback((propertyTypes: string[]) => {
    setState((prev) => ({ ...prev, propertyTypes }))
  }, [])

  const setAdvancedFilters = useCallback((filters: Partial<AdvancedFilters>) => {
    setState((prev) => ({
      ...prev,
      advancedFilters: { ...prev.advancedFilters, ...filters },
    }))
  }, [])

  const resetFilters = useCallback(() => {
    setState(initialFilters)
  }, [])

  return (
    <FilterContext.Provider
      value={{
        state,
        setQuery,
        setCategory,
        setPriceRange,
        setBeds,
        setPropertyTypes,
        setAdvancedFilters,
        resetFilters,
      }}
    >
      {children}
    </FilterContext.Provider>
  )
}

export function useFilter() {
  const context = useContext(FilterContext)
  if (context === undefined) {
    throw new Error('useFilter must be used within a FilterProvider')
  }
  return context
}
