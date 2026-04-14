'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Search, Bell, User, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { supabase } from '@/lib/supabase'
import { Session } from '@supabase/supabase-js'
import { Skeleton } from '@/components/ui/skeleton'
import { fetchUserProfiles } from '@/lib/api'
import { usePathname, useRouter } from 'next/navigation'

export function Navbar() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    let profileSubscription: { unsubscribe: () => void } | null = null

    // Get initial session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session)
      
      try {
        if (session) {
          const profiles = await fetchUserProfiles(session.user.id)
          if (profiles.length > 0) {
            if (profiles[0].status === 'suspended' && pathname !== '/suspended') {
              router.push('/suspended')
            }

            // REAL-TIME: Listen for changes to THIS user's profile
            profileSubscription = supabase
              .channel(`profile:${session.user.id}`)
              .on(
                'postgres_changes',
                {
                  event: 'UPDATE',
                  schema: 'public',
                  table: 'profiles',
                  filter: `id=eq.${session.user.id}`
                },
                (payload) => {
                  if (payload.new.status === 'suspended' && pathname !== '/suspended') {
                    router.push('/suspended')
                  }
                }
              )
              .subscribe()
          }
        }
      } catch (error) {
        console.error('Error in Navbar profile check:', error)
      } finally {
        setLoading(false)
      }
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session)
      
      try {
        // Cleanup old subscription on sign out
        if (event === 'SIGNED_OUT' && profileSubscription) {
          supabase.removeChannel(profileSubscription)
        }

        if (session && pathname !== '/suspended') {
          const profiles = await fetchUserProfiles(session.user.id)
          if (profiles.length > 0 && profiles[0].status === 'suspended') {
            router.push('/suspended')
          }
        }
      } catch (error) {
        console.error('Error in Navbar auth change handler:', error)
      }
    })

    return () => {
      subscription.unsubscribe()
      if (profileSubscription) {
        supabase.removeChannel(profileSubscription)
      }
    }
  }, [pathname, router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  const isOwner = session?.user.email === 'isaac.jz2007@gmail.com'
  // Note: We don't have the role here unless we fetch it, but we can show it for the owner email immediately
  // and for admins once they are verified.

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
        <Link 
          href="/" 
          className={`text-[15px] pb-1 border-b-2 transition-colors ${
            pathname === '/' 
              ? 'font-semibold text-foreground border-primary' 
              : 'font-medium text-muted-foreground hover:text-foreground border-transparent'
          }`}
        >
          Buy
        </Link>
        <Link 
          href="/rent" 
          className={`text-[15px] pb-1 border-b-2 transition-colors ${
            pathname === '/rent' 
              ? 'font-semibold text-foreground border-primary' 
              : 'font-medium text-muted-foreground hover:text-foreground border-transparent'
          }`}
        >
          Rent
        </Link>
        <Link 
          href="/sell" 
          className={`text-[15px] pb-1 border-b-2 transition-colors ${
            pathname === '/sell' 
              ? 'font-semibold text-foreground border-primary' 
              : 'font-medium text-muted-foreground hover:text-foreground border-transparent'
          }`}
        >
          Sell
        </Link>
        <Link 
          href="/saved" 
          className={`text-[15px] pb-1 border-b-2 transition-colors ${
            pathname === '/saved' 
              ? 'font-semibold text-foreground border-primary' 
              : 'font-medium text-muted-foreground hover:text-foreground border-transparent'
          }`}
        >
          Saved Homes
        </Link>
        <Link 
          href="/dashboard/properties" 
          className={`text-[15px] pb-1 border-b-2 transition-colors ${
            pathname.startsWith('/dashboard/properties') 
              ? 'font-semibold text-foreground border-primary' 
              : 'font-medium text-muted-foreground hover:text-foreground border-transparent'
          }`}
        >
          My Properties
        </Link>
        {isOwner && (
          <Link 
            href="/dashboard/users" 
            className={`text-[15px] pb-1 border-b-2 transition-colors flex items-center gap-1 ${
              pathname === '/dashboard/users' 
                ? 'font-bold text-orange-600 border-orange-600' 
                : 'font-bold text-orange-600 hover:text-orange-700 border-transparent'
            }`}
          >
            <Shield className="size-4" />
            Users
          </Link>
        )}
      </div>

      {/* Action Icons & Profile */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted" aria-label="Search">
          <Search className="size-5 text-foreground" />
        </Button>
        <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-muted" aria-label="Notifications">
          <Bell className="size-5 text-foreground" />
          <span className="absolute top-2 right-2.5 size-2 bg-red-500 rounded-full border-2 border-background"></span>
        </Button>
        
        {loading ? (
          <Skeleton className="h-9 w-24 rounded-full" />
        ) : (
          <>
            {session ? (
              <div className="flex items-center gap-4">
                <Link href="/profile">
                  <Button variant="ghost" size="icon" className="rounded-full ring-1 ring-zinc-200 p-0.5 hover:bg-muted" aria-label="Profile">
                    <Avatar className="size-9">
                      <AvatarImage src={session.user.user_metadata.avatar_url} alt={session.user.user_metadata.full_name || 'User'} />
                      <AvatarFallback className="bg-orange-100 text-orange-800">
                        <User className="size-5" />
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </Link>
                <Button variant="outline" size="sm" className="rounded-full" onClick={handleLogout} aria-label="Logout">
                  Logout
                </Button>
              </div>
            ) : (
              <Button variant="default" className="rounded-full px-6">
                <Link href="/login">Sign In</Link>
              </Button>
            )}
          </>
        )}
      </div>
    </nav>
  )
}
