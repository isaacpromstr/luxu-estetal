import { render, screen, fireEvent, act } from '@testing-library/react'
import { FilterModal } from '@/components/FilterModal'
import { FilterProvider } from '@/lib/filter-context'
import { describe, it, expect, vi } from 'vitest'
import React from 'react'

describe('FilterModal', () => {
  it('renders the filters trigger button', () => {
    render(
      <FilterProvider>
        <FilterModal onApply={vi.fn()} />
      </FilterProvider>
    )
    expect(screen.getByRole('button', { name: /filters/i })).toBeDefined()
  })

  it('opens the dialog when filters trigger is clicked', async () => {
    render(
      <FilterProvider>
        <FilterModal onApply={vi.fn()} />
      </FilterProvider>
    )
    const trigger = screen.getByRole('button', { name: /filters/i })
    await act(async () => {
      fireEvent.click(trigger)
    })
    expect(screen.getByText(/filter properties/i)).toBeDefined()
  })

  it('allows selecting property types', async () => {
    render(
      <FilterProvider>
        <FilterModal onApply={vi.fn()} />
      </FilterProvider>
    )
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /filters/i }))
    })
    
    const houseCheckbox = screen.getByRole('checkbox', { name: /^house$/i })
    await act(async () => {
      fireEvent.click(houseCheckbox)
    })
    expect(houseCheckbox).toHaveAttribute('data-checked', '')
  })

  it('allows selecting bedroom options', async () => {
    render(
      <FilterProvider>
        <FilterModal onApply={vi.fn()} />
      </FilterProvider>
    )
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /filters/i }))
    })
    
    const bed2 = screen.getByRole('button', { name: '2' })
    await act(async () => {
      fireEvent.click(bed2)
    })
    expect(bed2).toBeDefined()
  })

  it('calls onApply with correct values when apply button is clicked', async () => {
    const onApply = vi.fn()
    render(
      <FilterProvider>
        <FilterModal onApply={onApply} />
      </FilterProvider>
    )
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /filters/i }))
    })
    
    // Select a property type
    const villaCheckbox = screen.getByRole('checkbox', { name: /^villa$/i })
    await act(async () => {
      fireEvent.click(villaCheckbox)
    })
    
    // Click apply
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /apply filters/i }))
    })
    
    expect(onApply).toHaveBeenCalledWith(expect.objectContaining({
      propertyTypes: ['Villa']
    }))
  })

  it('resets filters when reset button is clicked', async () => {
    const onApply = vi.fn()
    render(
      <FilterProvider>
        <FilterModal onApply={onApply} />
      </FilterProvider>
    )
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /filters/i }))
    })
    
    // Select Villa
    const villaCheckbox = screen.getByRole('checkbox', { name: /^villa$/i })
    await act(async () => {
      fireEvent.click(villaCheckbox)
    })
    expect(villaCheckbox).toHaveAttribute('data-checked', '')
    
    // Click reset
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /reset/i }))
    })
    
    expect(villaCheckbox).not.toHaveAttribute('data-checked')
  })
})


