"use client"

import { useState, useEffect } from "react"
import { GlassButton, GlassCard, BottomPanel, PageContainer, Header } from "@/components/glass-ui"
import { PhoneIcon, LocationIcon } from "@/components/service-icons"

interface TrackingScreenProps {
  workerId: string
  onBack: () => void
  onComplete: () => void
}

export function TrackingScreen({ onBack, onComplete }: TrackingScreenProps) {
  const [distance, setDistance] = useState(2.5)
  const [eta, setEta] = useState(8)

  // Simulate worker approaching
  useEffect(() => {
    const interval = setInterval(() => {
      setDistance(prev => {
        const newDist = Math.max(0, prev - 0.1)
        setEta(Math.ceil(newDist * 3))
        return newDist
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <PageContainer hasBottomPanel>
      <Header title="Worker Coming" onBack={onBack} />
      
      {/* Map Placeholder */}
      <div className="relative h-[50vh] bg-muted/30">
        {/* Simple map visualization */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Your location */}
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-primary animate-pulse" />
            </div>
            
            {/* Worker approaching - animated */}
            <div 
              className="absolute flex flex-col items-center"
              style={{
                top: `-${100 - (distance * 30)}px`,
                left: `${60 - (distance * 15)}px`,
                transition: "all 2s ease-out"
              }}
            >
              <div className="w-10 h-10 rounded-full bg-primary shadow-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-foreground" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <span className="text-xs font-medium text-foreground mt-1 bg-background/80 px-2 py-1 rounded">
                Suresh
              </span>
            </div>
          </div>
        </div>

        {/* ETA Badge */}
        <div className="absolute top-4 right-4">
          <GlassCard className="px-4 py-2 text-center">
            <p className="text-2xl font-bold text-primary">{eta}</p>
            <p className="text-xs text-muted-foreground">min away</p>
          </GlassCard>
        </div>
      </div>

      {/* Status Updates */}
      <div className="p-4">
        <GlassCard className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <svg className="w-5 h-5 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="font-medium text-foreground">Worker assigned</p>
              <p className="text-sm text-muted-foreground">Suresh is on the way</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 opacity-50">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <LocationIcon className="w-5 h-5 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium text-foreground">Arriving soon</p>
              <p className="text-sm text-muted-foreground">{distance.toFixed(1)} km away</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 opacity-30">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="font-medium text-foreground">Work in progress</p>
              <p className="text-sm text-muted-foreground">Will start soon</p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Bottom Panel */}
      <BottomPanel>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
            <span className="text-xl font-bold text-muted-foreground">S</span>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-foreground">Suresh Kumar</p>
            <p className="text-sm text-muted-foreground">Plumber • Rs 300/hr</p>
          </div>
          <button className="w-12 h-12 rounded-full bg-primary flex items-center justify-center press-scale">
            <PhoneIcon className="w-6 h-6 text-primary-foreground" />
          </button>
        </div>
        
        <GlassButton
          variant="primary"
          size="xl"
          onClick={onComplete}
        >
          Work Completed? Pay Now
        </GlassButton>
      </BottomPanel>
    </PageContainer>
  )
}
