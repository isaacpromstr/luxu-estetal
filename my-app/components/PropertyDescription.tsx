'use client'

import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PropertyDescriptionProps {
  description: string
}

/**
 * Property description component with a "Read more" toggle for long text.
 */
export function PropertyDescription({ description }: PropertyDescriptionProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  // Split description by newlines to render as paragraphs
  const paragraphs = description.split('\n').filter(p => p.trim() !== '')

  return (
    <div className="bg-card p-8 rounded-xl shadow-sm border border-primary/5">
      <h2 className="text-lg font-semibold mb-4 text-foreground">About this home</h2>
      
      <div 
        className={cn(
          "prose prose-slate max-w-none text-muted-foreground leading-relaxed transition-all duration-300 overflow-hidden",
          !isExpanded && "max-h-[120px] relative"
        )}
      >
        <div className="space-y-4">
          {paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        
        {/* Gradient overlay for truncated text */}
        {!isExpanded && (
          <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-card to-transparent" />
        )}
      </div>

      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-4 text-primary font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all"
      >
        {isExpanded ? (
          <>
            Read less
            <ChevronUp className="size-4" />
          </>
        ) : (
          <>
            Read more
            <ChevronDown className="size-4" />
          </>
        )}
      </button>
    </div>
  )
}
