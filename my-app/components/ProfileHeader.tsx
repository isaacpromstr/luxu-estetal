'use client'

import React, { useRef, useState } from 'react'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { UserProfile, useProfile } from '@/lib/ProfileContext'
import { Camera, Loader2 } from 'lucide-react'
import { uploadAvatar } from '@/lib/api'

interface ProfileHeaderProps {
  profile: UserProfile
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ profile }) => {
  const { updateProfile } = useProfile()
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const initials = profile.full_name
    ? profile.full_name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'U'

  const handleAvatarClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    try {
      const publicUrl = await uploadAvatar(profile.id, file)
      await updateProfile({ avatar_url: publicUrl })
    } catch (error) {
      console.error('Error updating avatar:', error)
      alert('Failed to upload avatar. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-white rounded-xl shadow-sm border border-border">
      <div className="relative group">
        <Avatar size="lg" className="size-24 border-4 border-background overflow-hidden">
          <AvatarImage src={profile.avatar_url} alt={profile.full_name || 'User'} />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        
        <button
          onClick={handleAvatarClick}
          disabled={isUploading}
          className="absolute inset-0 flex items-center justify-center bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-100"
          aria-label="Change avatar"
        >
          {isUploading ? (
            <Loader2 className="size-6 animate-spin" />
          ) : (
            <Camera className="size-6" />
          )}
        </button>
        
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
      </div>
      
      <div className="flex-1 text-center md:text-left">
        <h1 className="text-2xl font-bold text-foreground">
          {profile.full_name || 'User Profile'}
        </h1>
        <p className="text-muted-foreground mb-4">{profile.email}</p>
        
        {profile.bio && (
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">
              About
            </h2>
            <p className="text-foreground leading-relaxed">
              {profile.bio}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
