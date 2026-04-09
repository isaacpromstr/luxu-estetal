'use client'

import React, { useState, useEffect } from 'react'
import { Search, User, Shield, Briefcase, Wrench, MoreVertical, Ban, CheckCircle, ShieldAlert } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { fetchUserProfiles, updateUserProfile } from '@/lib/api'
import { UserProfile, UserRole, UserStatus } from '@/lib/types'
import { Skeleton } from '@/components/ui/skeleton'
import { Session } from '@supabase/supabase-js'

interface UserManagementPanelProps {
  session: Session
}

export function UserManagementPanel({ session }: UserManagementPanelProps) {
  const [users, setUsers] = useState<UserProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  const currentUserEmail = session.user.email
  const isOwner = currentUserEmail === 'isaac.jz2007@gmail.com'
  const currentUserRole = users.find(u => u.id === session.user.id)?.role

  useEffect(() => {
    loadUsers()
  }, [searchQuery])

  async function loadUsers() {
    try {
      setLoading(true)
      const data = await fetchUserProfiles(searchQuery)
      setUsers(data)
    } catch (error) {
      console.error('Error loading users:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateRole = async (userId: string, newRole: UserRole) => {
    // Permission check
    const userToUpdate = users.find(u => u.id === userId)
    if (!userToUpdate) return

    if (!isOwner) {
      // Admins can only change agent to viewer
      if (currentUserRole === 'admin') {
        if (!(userToUpdate.role === 'agent' && newRole === 'viewer')) {
          alert('Admins can only change Agents to Viewers.')
          return
        }
      } else {
        alert('You do not have permission to change roles.')
        return
      }
    }

    try {
      const updated = await updateUserProfile(userId, { role: newRole })
      setUsers(prev => prev.map(u => u.id === userId ? updated : u))
    } catch (error) {
      alert('Failed to update role.')
    }
  }

  const handleUpdateStatus = async (userId: string, newStatus: UserStatus) => {
    const userToUpdate = users.find(u => u.id === userId)
    if (!userToUpdate) return

    // Permission check
    if (!isOwner && currentUserRole !== 'admin') {
      alert('You do not have permission to change user status.')
      return
    }

    // Confirmation dialog
    const action = newStatus === 'suspended' ? 'SUSPENDER' : 'ACTIVAR'
    const confirmMessage = `¿Estás seguro de que deseas ${action} a ${userToUpdate.fullName}?\n\n${newStatus === 'suspended' ? 'El usuario no podrá acceder a las funciones de la web hasta que sea reactivado.' : 'El usuario recuperará el acceso total.'}`
    
    if (!window.confirm(confirmMessage)) {
      return
    }

    try {
      const updated = await updateUserProfile(userId, { status: newStatus })
      setUsers(prev => prev.map(u => u.id === userId ? updated : u))
    } catch (error) {
      console.error('Error updating status:', error)
      alert('Error al actualizar el estado del usuario.')
    }
  }

  const filteredUsersByTab = (roleType: 'admin' | 'staff' | 'repair' | 'other' | 'all') => {
    return users.filter(u => {
      if (roleType === 'all') return true
      if (roleType === 'admin') return u.role === 'admin'
      if (roleType === 'staff') return u.role === 'agent' || u.role === 'broker'
      if (roleType === 'repair') return u.role === 'repairman'
      if (roleType === 'other') return u.role === 'viewer'
      return true
    })
  }

  const UserCard = ({ user }: { user: UserProfile }) => (
    <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-center gap-4">
        <div className="relative">
          <Avatar className="size-12">
            <AvatarImage src={user.avatarUrl} alt={user.fullName} />
            <AvatarFallback className="bg-zinc-100 text-zinc-600">
              <User className="size-6" />
            </AvatarFallback>
          </Avatar>
          <span className={`absolute bottom-0 right-0 size-3 rounded-full border-2 border-white ${user.isConnected ? 'bg-green-500' : 'bg-zinc-300'}`}></span>
        </div>
        <div>
          <h3 className="font-semibold text-zinc-900">{user.fullName}</h3>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <p className="text-xs text-zinc-400 font-mono mt-0.5">ID: {user.id.substring(0, 8)}...</p>
        </div>
      </div>

      <div className="hidden md:flex flex-col items-center gap-1 px-4 border-x border-zinc-50">
        <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Performance</span>
        <div className="flex gap-4">
          <div className="text-center">
            <p className="text-sm font-bold text-zinc-900">{user.propertiesSold}</p>
            <p className="text-[10px] text-zinc-500">Sold</p>
          </div>
          <div className="text-center">
            <p className="text-sm font-bold text-zinc-900">${user.totalSales.toLocaleString()}</p>
            <p className="text-[10px] text-zinc-500">Sales</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Badge variant={user.status === 'suspended' ? 'destructive' : 'secondary'} className="rounded-full capitalize">
          {user.status}
        </Badge>
        
        <div className="flex items-center gap-2">
          {isOwner && (
            <select 
              value={user.role}
              onChange={(e) => handleUpdateRole(user.id, e.target.value as UserRole)}
              className="text-xs border rounded-lg px-2 py-1 bg-zinc-50 focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="admin">Admin</option>
              <option value="agent">Agent</option>
              <option value="broker">Broker</option>
              <option value="repairman">Repairman</option>
              <option value="viewer">Viewer</option>
            </select>
          )}

          {!isOwner && currentUserRole === 'admin' && user.role === 'agent' && (
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 text-[10px]"
              onClick={() => handleUpdateRole(user.id, 'viewer')}
            >
              Downgrade to Viewer
            </Button>
          )}

          {(isOwner || currentUserRole === 'admin') && (
            <Button
              variant="outline"
              size="sm"
              className={`rounded-full px-4 gap-2 ${user.status === 'suspended' ? 'text-green-600 border-green-200 hover:bg-green-50' : 'text-red-600 border-red-200 hover:bg-red-50'}`}
              onClick={() => handleUpdateStatus(user.id, user.status === 'suspended' ? 'active' : 'suspended')}
            >
              {user.status === 'suspended' ? (
                <>
                  <CheckCircle className="size-4" />
                  Activar Usuario
                </>
              ) : (
                <>
                  <Ban className="size-4" />
                  Suspender Usuario
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-400" />
          <Input 
            placeholder="Search users by name, email or ID..." 
            className="pl-10 rounded-full bg-zinc-50 border-zinc-200"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-zinc-100 p-1 rounded-2xl mb-6">
          <TabsTrigger value="all" className="rounded-xl px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">All Users</TabsTrigger>
          <TabsTrigger value="admin" className="rounded-xl px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <Shield className="size-4 mr-2" />
            Administrators
          </TabsTrigger>
          <TabsTrigger value="staff" className="rounded-xl px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <Briefcase className="size-4 mr-2" />
            Agents & Brokers
          </TabsTrigger>
          <TabsTrigger value="repair" className="rounded-xl px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <Wrench className="size-4 mr-2" />
            Repairmen
          </TabsTrigger>
          <TabsTrigger value="other" className="rounded-xl px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <User className="size-4 mr-2" />
            Viewers
          </TabsTrigger>
        </TabsList>

        {['all', 'admin', 'staff', 'repair', 'other'].map((tab) => (
          <TabsContent key={tab} value={tab} className="mt-0">
            <div className="space-y-4">
              {loading ? (
                Array(3).fill(0).map((_, i) => (
                  <Skeleton key={i} className="h-20 w-full rounded-2xl" />
                ))
              ) : filteredUsersByTab(tab as any).length > 0 ? (
                filteredUsersByTab(tab as any).map((user) => (
                  <UserCard key={user.id} user={user} />
                ))
              ) : (
                <div className="text-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed border-zinc-200">
                  <p className="text-muted-foreground">No users found in this category.</p>
                </div>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
