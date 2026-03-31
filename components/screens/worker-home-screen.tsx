"use client"

import { useState } from "react"
import { GlassCard, PageContainer } from "@/components/glass-ui"
import { cn } from "@/lib/utils"

interface WorkerHomeScreenProps {
  onLogout: () => void
  workerName?: string
}

export function WorkerHomeScreen({ onLogout, workerName = "Ramesh" }: WorkerHomeScreenProps) {
  const [isReady, setIsReady] = useState(false)

  return (
    <PageContainer className="flex flex-col">
      {/* Header */}
      <header className="glass-solid px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-primary font-bold text-lg">
              {workerName[0]}
            </span>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Welcome back</p>
            <p className="font-semibold text-foreground">{workerName}</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center press-scale"
        >
          <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        {/* Big Ready Button */}
        <button
          onClick={() => setIsReady(!isReady)}
          className={cn(
            "w-64 h-64 rounded-full flex flex-col items-center justify-center gap-4 transition-all duration-300 press-scale",
            isReady 
              ? "bg-primary shadow-2xl glow-primary" 
              : "glass"
          )}
        >
          <div className={cn(
            "w-20 h-20 rounded-full flex items-center justify-center transition-colors",
            isReady ? "bg-primary-foreground/20" : "bg-primary/20"
          )}>
            <svg 
              className={cn(
                "w-12 h-12 transition-colors",
                isReady ? "text-primary-foreground" : "text-primary"
              )} 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className={cn(
            "text-xl font-bold transition-colors",
            isReady ? "text-primary-foreground" : "text-foreground"
          )}>
            {isReady ? "Ready for Work" : "I am Ready"}
          </span>
          <span className={cn(
            "text-sm transition-colors",
            isReady ? "text-primary-foreground/80" : "text-muted-foreground"
          )}>
            {isReady ? "Waiting for jobs..." : "Tap to go online"}
          </span>
        </button>

        {/* Status Indicator */}
        <div className="mt-8">
          <GlassCard className="flex items-center gap-3 px-6">
            <div className={cn(
              "w-3 h-3 rounded-full",
              isReady ? "bg-primary animate-pulse" : "bg-muted-foreground"
            )} />
            <span className="text-sm text-foreground">
              {isReady ? "Online - Accepting jobs" : "Offline"}
            </span>
          </GlassCard>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="p-4 grid grid-cols-2 gap-4">
        <GlassCard className="text-center">
          <p className="text-3xl font-bold text-primary">12</p>
          <p className="text-sm text-muted-foreground">Jobs Today</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-3xl font-bold text-primary">4.8</p>
          <p className="text-sm text-muted-foreground">Rating</p>
        </GlassCard>
      </div>
    </PageContainer>
  )
}
