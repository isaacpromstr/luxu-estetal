'use client'

import React from 'react'
import { Star, MessageSquare, Phone } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Agent } from '@/lib/types'

interface AgentCardProps {
  agent: Agent
}

/**
 * Agent card component for property details screen.
 * Displays agent info and provides contact actions.
 */
export function AgentCard({ agent }: AgentCardProps) {
  return (
    <div className="bg-card p-6 rounded-xl shadow-sm border border-primary/5">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <Avatar className="size-14 border-2 border-background ring-2 ring-primary/10">
            <AvatarImage src={agent.avatarUrl} alt={agent.name} />
            <AvatarFallback>{agent.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-foreground leading-none">{agent.name}</h3>
              {agent.isTopRated && (
                <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-[10px] py-0 px-1.5 h-4 uppercase font-bold tracking-wider">
                  Top Rated Agent
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Star className="size-3.5 fill-yellow-400 text-yellow-400" />
              <span className="font-medium text-foreground">{agent.rating}</span>
              <span className="text-muted-foreground">(Reviews)</span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="size-9 rounded-full">
            <MessageSquare className="size-4" />
          </Button>
          <Button variant="outline" size="icon" className="size-9 rounded-full">
            <Phone className="size-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
          Schedule Visit
        </Button>
        <Button variant="outline" className="w-full font-semibold">
          Contact Agent
        </Button>
      </div>
    </div>
  )
}
