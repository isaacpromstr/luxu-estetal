'use client'

import React from 'react'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { UserProfile } from '@/lib/ProfileContext'

interface ProfileHeaderProps {
  profile: UserProfile
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ profile }) => {
  const initials = profile.full_name
    ? profile.full_name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'U'

  return (
    <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-white rounded-xl shadow-sm border border-border">
      <Avatar size="lg" className="size-24 border-4 border-background">
        <AvatarImage src={profile.avatar_url} alt={profile.full_name || 'User'} />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      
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
