'use client'

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import { ProfileHeader } from '@/components/ProfileHeader'
import { ProfileEditForm } from '@/components/ProfileEditForm'
import { FavoritePropertiesList } from '@/components/FavoritePropertiesList'
import { AccountSettings } from '@/components/AccountSettings'
import { useProfile } from '@/lib/ProfileContext'
import { Loader2, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ProfilePage() {
  const router = useRouter()
  const { profile, loading, error, updateProfile } = useProfile()

  useEffect(() => {
    if (!loading && !profile && !error) {
      router.push('/login')
    }
  }, [profile, loading, error, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30" data-testid="loading">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="size-12 animate-spin text-primary" />
          <p className="text-muted-foreground font-medium">Loading profile...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md text-center">
          <p className="text-destructive font-bold text-lg mb-4">Error loading profile</p>
          <p className="text-muted-foreground mb-6">{error.message}</p>
          <Button onClick={() => window.location.reload()} className="rounded-full">
            Retry
          </Button>
        </div>
      </div>
    )
  }

  if (!profile) return null

  return (
    <div className="min-h-screen bg-muted/30 pb-12">
      <Navbar />
      
      <main className="container max-w-5xl mx-auto px-4 pt-24 space-y-12">
        <section>
          <ProfileHeader profile={profile} />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-xl font-bold text-foreground mb-6">Edit Profile</h2>
              <ProfileEditForm profile={profile} onSave={updateProfile} />
            </section>

            <section>
              <div className="flex items-center gap-2 mb-6">
                <Heart className="size-5 text-primary fill-primary" />
                <h2 className="text-xl font-bold text-foreground">Favorite Properties</h2>
              </div>
              <FavoritePropertiesList />
            </section>
          </div>
          
          <div className="space-y-8">
            <section className="sticky top-24">
              <h2 className="text-xl font-bold text-foreground mb-6">Settings</h2>
              <AccountSettings />
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
