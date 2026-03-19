'use client'

import React from 'react'
import Link from 'next/link'
import { Search, Bell, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b bg-background">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          LuxeEstate
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8">
        <Link href="/buy" className="text-sm font-medium hover:text-primary transition-colors border-b-2 border-primary pb-1">
          Buy
        </Link>
        <Link href="/rent" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors pb-1">
          Rent
        </Link>
        <Link href="/sell" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors pb-1">
          Sell
        </Link>
        <Link href="/saved" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors pb-1">
          Saved Homes
        </Link>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" aria-label="Search">
          <Search className="size-5" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
          <Bell className="size-5" />
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-background"></span>
        </Button>
        <Button variant="ghost" size="icon" aria-label="Profile" className="rounded-full">
          <Avatar className="size-8">
            <AvatarImage src="/avatar-placeholder.png" alt="User" />
            <AvatarFallback><User /></AvatarFallback>
          </Avatar>
        </Button>
      </div>
    </nav>
  )
}
