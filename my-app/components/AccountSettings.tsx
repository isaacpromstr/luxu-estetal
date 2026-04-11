'use client'

import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Button } from './ui/button'
import { Checkbox } from './ui/checkbox'
import { Label } from './ui/label'
import { Shield, Bell, Lock } from 'lucide-react'

export function AccountSettings() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
      <Tabs defaultValue="security" className="w-full">
        <div className="border-b border-border px-6 pt-4">
          <TabsList className="bg-transparent gap-6 h-12 p-0" variant="line">
            <TabsTrigger value="security" className="gap-2 px-0 rounded-none data-active:bg-transparent">
              <Shield className="size-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2 px-0 rounded-none data-active:bg-transparent">
              <Bell className="size-4" />
              Notifications
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="p-6">
          <TabsContent value="security" className="space-y-8 mt-0">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-foreground font-semibold">
                <Lock className="size-4 text-muted-foreground" />
                <h3>Password</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                You can change your password to keep your account secure.
              </p>
              <Button variant="outline" className="rounded-full">
                Update Password
              </Button>
            </div>

            <div className="pt-6 border-t border-border/50">
              <h3 className="font-semibold text-foreground mb-4">Two-Factor Authentication</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Add an extra layer of security to your account by requiring more than just a password to log in.
              </p>
              <Button variant="outline" className="rounded-full" disabled>
                Enable 2FA
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-8 mt-0">
            <div className="space-y-6">
              <h3 className="font-semibold text-foreground">Email Notifications</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Checkbox id="notif-properties" defaultChecked />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor="notif-properties" className="text-sm font-medium">New property alerts</Label>
                    <p className="text-xs text-muted-foreground">Notify me when new properties match my saved searches.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Checkbox id="notif-marketing" />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor="notif-marketing" className="text-sm font-medium">Marketing and promotions</Label>
                    <p className="text-xs text-muted-foreground">Receive news, tips, and exclusive offers.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-border/50 space-y-6">
              <h3 className="font-semibold text-foreground">Account Alerts</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Checkbox id="notif-security" defaultChecked />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor="notif-security" className="text-sm font-medium">Security alerts</Label>
                    <p className="text-xs text-muted-foreground">Get notified about suspicious login attempts or account changes.</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
