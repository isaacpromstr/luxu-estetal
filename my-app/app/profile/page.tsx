'use client'

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import { ProfileHeader } from '@/components/ProfileHeader'
import { ProfileEditForm } from '@/components/ProfileEditForm'
import { FavoritePropertiesList } from '@/components/FavoritePropertiesList'
import { useProfile } from '@/lib/ProfileContext'
import { Loader2, Heart } from 'lucide-react'

export default function ProfilePage() {
  const router = useRouter()
  const { profile, loading, updateProfile } = useProfile()

  useEffect(() => {
    if (!loading && !profile) {
      router.push('/login')
    }
  }, [profile, loading, router])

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
              <div className="bg-white p-6 rounded-xl shadow-sm border border-border mb-8">
                <h2 className="text-lg font-bold text-foreground mb-4">Account Overview</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-muted-foreground text-sm">Status</span>
                    <span className="text-green-600 text-sm font-semibold flex items-center gap-1.5">
                      <span className="size-2 bg-green-600 rounded-full" />
                      Active
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-muted-foreground text-sm">Member Since</span>
                    <span className="text-foreground text-sm font-medium">April 2026</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
