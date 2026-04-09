'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Github, Chrome, ArrowLeft, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'

export default function LoginPage() {
  const [loading, setLoading] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleLogin = async (provider: 'google' | 'github') => {
    try {
      setLoading(provider)
      setError(null)
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })
      if (error) throw error
    } catch (err: any) {
      setError(err.message || 'An error occurred during sign in')
      setLoading(null)
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md border-none shadow-xl">
        <CardHeader className="space-y-1 text-center pt-8">
          <div className="flex justify-center mb-4">
            <div className="size-12 bg-primary rounded-xl flex items-center justify-center text-white text-lg font-bold">
              LE
            </div>
          </div>
          <CardTitle className="text-3xl font-bold tracking-tight">Welcome Back</CardTitle>
          <CardDescription className="text-muted-foreground text-base">
            Sign in to manage your properties and saved homes
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 py-6 px-8">
          {error && (
            <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-3 rounded-lg mb-2">
              {error}
            </div>
          )}
          
          <Button 
            variant="outline" 
            className="w-full h-12 text-base font-medium transition-all hover:bg-muted"
            onClick={() => handleLogin('google')}
            disabled={!!loading}
            aria-label="Continue with Google"
          >
            {loading === 'google' ? (
              <Loader2 className="mr-3 h-5 w-5 animate-spin" />
            ) : (
              <Chrome className="mr-3 h-5 w-5 text-[#4285F4]" />
            )}
            Continue with Google
          </Button>
          <Button 
            variant="outline" 
            className="w-full h-12 text-base font-medium transition-all hover:bg-muted"
            onClick={() => handleLogin('github')}
            disabled={!!loading}
            aria-label="Continue with GitHub"
          >
            {loading === 'github' ? (
              <Loader2 className="mr-3 h-5 w-5 animate-spin" />
            ) : (
              <Github className="mr-3 h-5 w-5" />
            )}
            Continue with GitHub
          </Button>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 pb-10">
          <div className="text-center text-sm text-muted-foreground">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </div>
          <Link 
            href="/" 
            className="flex items-center gap-2 text-sm text-primary font-medium hover:underline transition-all"
            aria-label="Back to Home"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}
