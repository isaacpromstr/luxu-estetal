'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, MapPin, Bed, Bath, Maximize, MessageSquare, ArrowRight, Calendar as CalendarIcon, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Textarea } from '@/components/ui/textarea'
import { fetchPropertyById, createViewing } from '@/lib/api'
import { Property } from '@/lib/types'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'
import { supabase } from '@/lib/supabase'

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM'
]

export default function ScheduleViewingPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  
  const [property, setProperty] = useState<Property | undefined>(undefined)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function loadProperty() {
      try {
        const data = await fetchPropertyById(id)
        setProperty(data)
      } catch (error) {
        console.error('Error loading property:', error)
      } finally {
        setLoading(false)
      }
    }
    loadProperty()
  }, [id])

  const handleConfirm = async () => {
    if (!date || !selectedTime || !property) return

    setSubmitting(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        // Redirect to login if not authenticated
        router.push(`/login?redirectTo=/property/${id}/schedule`)
        return
      }

      await createViewing({
        propertyId: property.id,
        userId: user.id,
        scheduledDate: format(date, 'yyyy-MM-dd'),
        scheduledTime: selectedTime,
        message: message.trim() || undefined,
      })

      // Success! Redirect to dashboard
      router.push('/dashboard')
    } catch (error) {
      console.error('Error scheduling visit:', error)
      alert('Failed to schedule your visit. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50/50">
        <div className="animate-pulse text-zinc-400 font-medium">Loading property details...</div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50/50 p-6 text-center">
        <h1 className="text-2xl font-bold text-zinc-900">Property not found</h1>
        <p className="text-zinc-500 mt-2 mb-6">The property you're looking for doesn't exist or has been removed.</p>
        <Button onClick={() => router.back()}>Go Back</Button>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-zinc-50/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Back Button */}
        <div>
          <Button 
            variant="ghost" 
            onClick={() => router.back()}
            className="group text-zinc-500 hover:text-zinc-900 gap-2 p-0 h-auto font-medium"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            Back to property details
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Property Summary */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="overflow-hidden border-none shadow-sm rounded-3xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={property.images[0]}
                  alt={property.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-[10px] font-bold py-1 px-3 text-foreground rounded-full border-none">
                    {property.category === 'Buy' ? 'FOR SALE' : 'FOR RENT'}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-900">{property.title}</h2>
                  <div className="flex items-center gap-1.5 text-zinc-500 text-sm">
                    <MapPin className="size-4 text-zinc-400" />
                    <span>{typeof property.location === 'string' ? property.location : `${property.location.address}, ${property.location.city}`}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between py-4 border-y border-zinc-100">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-bold">Price</span>
                    <span className="text-xl font-bold text-zinc-900">{property.priceDisplay}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center gap-1">
                      <Bed className="size-4 text-zinc-400" />
                      <span className="text-[10px] font-bold text-zinc-600 uppercase">{property.beds} Beds</span>
                    </div>
                    <div className="w-px h-6 bg-zinc-100" />
                    <div className="flex flex-col items-center gap-1">
                      <Bath className="size-4 text-zinc-400" />
                      <span className="text-[10px] font-bold text-zinc-600 uppercase">{property.baths} Baths</span>
                    </div>
                    <div className="w-px h-6 bg-zinc-100" />
                    <div className="flex flex-col items-center gap-1">
                      <Maximize className="size-4 text-zinc-400" />
                      <span className="text-[10px] font-bold text-zinc-600 uppercase">{property.area} m²</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="size-12 rounded-full overflow-hidden bg-zinc-100 border border-zinc-200">
                    {property.agent.avatarUrl ? (
                      <Image 
                        src={property.agent.avatarUrl} 
                        alt={property.agent.name} 
                        width={48} 
                        height={48} 
                        className="size-full object-cover"
                      />
                    ) : (
                      <div className="size-full flex items-center justify-center text-zinc-400">
                        <Clock className="size-6" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-tight">Hosted by</p>
                    <p className="font-semibold text-zinc-900">{property.agent.name}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-full text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100">
                    <MessageSquare className="size-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Scheduler Form */}
          <div className="lg:col-span-7 space-y-8 bg-white p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-zinc-100">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Schedule a Viewing</h1>
              <p className="text-zinc-500">Choose a date and time to tour the property in person.</p>
            </div>

            <div className="space-y-8">
              {/* Date Selection */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-widest">Select Date</h3>
                  {date && <span className="text-sm font-medium text-zinc-500">{format(date, 'MMMM yyyy')}</span>}
                </div>
                
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal h-14 rounded-2xl border-zinc-200 px-6",
                          !date && "text-muted-foreground"
                        )}
                      />
                    }
                  >
                    <CalendarIcon className="mr-3 size-4 text-zinc-400" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 rounded-3xl overflow-hidden shadow-2xl border-zinc-100" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                      disabled={(date) => date < new Date() || date.getDay() === 0} // Disable past and Sundays
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Time Selection */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-widest">Available Times</h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {TIME_SLOTS.map((time) => (
                    <Button
                      key={time}
                      variant="outline"
                      onClick={() => setSelectedTime(time)}
                      className={cn(
                        "h-11 rounded-xl text-sm font-medium transition-all",
                        selectedTime === time 
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-lg shadow-zinc-200" 
                          : "text-zinc-500 border-zinc-200 hover:border-zinc-900 hover:text-zinc-900"
                      )}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div className="space-y-4">
                <label className="text-xs font-bold text-zinc-900 uppercase tracking-widest flex items-center justify-between">
                  Message for the agent
                  <span className="text-zinc-400 font-normal normal-case">Optional</span>
                </label>
                <Textarea 
                  placeholder="Any specific questions or requests?" 
                  className="min-h-[120px] rounded-2xl border-zinc-200 bg-zinc-50/50 p-6 focus:ring-zinc-900 focus:border-zinc-900 resize-none"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-4 pt-4 border-t border-zinc-100">
                <Button 
                  variant="ghost" 
                  className="text-zinc-500 font-medium px-6 hover:bg-zinc-50" 
                  onClick={() => router.back()}
                  disabled={submitting}
                >
                  Cancel
                </Button>
                <Button 
                  className="bg-zinc-900 hover:bg-zinc-800 text-white h-14 px-10 rounded-2xl font-bold shadow-xl shadow-zinc-200 transition-all hover:-translate-y-0.5 active:translate-y-0 group"
                  disabled={!date || !selectedTime || submitting}
                  onClick={handleConfirm}
                >
                  {submitting ? 'Scheduling...' : 'Confirm Visit'}
                  {!submitting && <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
