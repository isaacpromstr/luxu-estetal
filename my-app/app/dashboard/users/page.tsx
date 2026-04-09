'use client'

import React, { useEffect, useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { UserManagementPanel } from '@/components/UserManagementPanel'
import { supabase } from '@/lib/supabase'
import { Session } from '@supabase/supabase-js'
import { Loader2, ShieldAlert } from 'lucide-react'
import { fetchUserProfiles } from '@/lib/api'
import { UserProfile } from '@/lib/types'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function UserManagementPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadSession() {
      const { data: { session } } = await supabase.auth.getSession()
      setSession(session)
      
      if (session) {
        // Fetch current user's profile to check role
        const profiles = await fetchUserProfiles(session.user.id)
        if (profiles.length > 0) {
          setUserProfile(profiles[0])
        }
      }
      setLoading(false)
    }
    loadSession()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container max-w-7xl mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
      </div>
    )
  }

  const isOwner = session?.user.email === 'isaac.jz2007@gmail.com'
  const isAdmin = userProfile?.role === 'admin'

  if (!session || (!isOwner && !isAdmin)) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container max-w-7xl mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="size-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-6">
            <ShieldAlert className="size-8" />
          </div>
          <h1 className="text-3xl font-bold mb-3 tracking-tight">Acceso Denegado</h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Esta página es exclusiva para el Propietario y Administradores del sistema.
          </p>
          <Button render={<Link href="/" />} nativeButton={false} className="rounded-full px-8">
            Volver al Inicio
          </Button>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Gestión de Usuarios</h1>
          <p className="text-muted-foreground mt-1">Supervisa roles, estados y estadísticas de todos los usuarios.</p>
        </div>

        <UserManagementPanel session={session} />
      </main>
    </div>
  )
}
