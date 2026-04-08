'use client'

import React from 'react'
import Link from 'next/link'
import { Search, Bell, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export function Navbar() {
  return (
    <nav className="flex items-center justify-between px-4 md:px-8 py-5 bg-background sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Link href="/" className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white text-xs">LE</div>
          LuxeEstate
        </Link>
      </div>

      {/* Navigation Links - Centered */}
      <div className="hidden md:flex items-center gap-10">
        <Link href="/buy" className="text-[15px] font-semibold text-foreground border-b-2 border-primary pb-1">
          Buy
        </Link>
        <Link href="/rent" className="text-[15px] font-medium text-muted-foreground hover:text-foreground transition-colors pb-1 border-b-2 border-transparent">
          Rent
        </Link>
        <Link href="/sell" className="text-[15px] font-medium text-muted-foreground hover:text-foreground transition-colors pb-1 border-b-2 border-transparent">
          Sell
        </Link>
        <Link href="/saved" className="text-[15px] font-medium text-muted-foreground hover:text-foreground transition-colors pb-1 border-b-2 border-transparent">
          Saved Homes
        </Link>
        <Link href="/dashboard/properties" className="text-[15px] font-medium text-muted-foreground hover:text-foreground transition-colors pb-1 border-b-2 border-transparent">
          My Properties
        </Link>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" aria-label="Search" className="rounded-full hover:bg-muted">
          <Search className="size-5 text-foreground" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Notifications" className="relative rounded-full hover:bg-muted">
          <Bell className="size-5 text-foreground" />
          <span className="absolute top-2 right-2.5 size-2 bg-red-500 rounded-full border-2 border-background"></span>
        </Button>
        <Button variant="ghost" size="icon" aria-label="Profile" className="rounded-full ring-1 ring-zinc-200 p-0.5">
          <Avatar className="size-9">
            <AvatarImage src="/avatar-placeholder.png" alt="User" />
            <AvatarFallback className="bg-orange-100 text-orange-800"><User className="size-5" /></AvatarFallback>
          </Avatar>
        </Button>
      </div>
    </nav>
  )
}
