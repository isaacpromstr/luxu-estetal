'use client'

import React from 'react'
import { Ban, Mail, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function SuspendedPage() {
  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-zinc-50 p-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-10 shadow-xl border border-zinc-100 text-center">
        <div className="size-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
          <Ban className="size-10" />
        </div>
        
        <h1 className="text-3xl font-bold text-zinc-900 mb-4 tracking-tight">Cuenta Suspendida</h1>
        
        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
          Tu cuenta ha sido suspendida temporalmente por un administrador. Si crees que esto es un error, por favor contacta con nuestro equipo de soporte.
        </p>

        <div className="space-y-4">
          <Button 
            className="w-full h-14 rounded-2xl text-lg font-bold gap-3 shadow-lg shadow-primary/20"
            onClick={() => window.open('https://mail.google.com/mail/?view=cm&fs=1&to=negrazo22220@gmail.com&su=Reclamación de Cuenta Suspendida', '_blank')}
          >
            <Mail className="size-5" />
            Contactar Soporte
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full h-12 rounded-xl text-zinc-500 hover:text-zinc-900"
            onClick={handleLogout}
          >
            Cerrar Sesión
          </Button>
        </div>

        <div className="mt-10 pt-8 border-t border-zinc-50">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="size-4" />
            Volver a la página principal
          </Link>
        </div>
      </div>
    </div>
  )
}
