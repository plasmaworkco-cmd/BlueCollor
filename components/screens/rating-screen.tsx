"use client"

import { useState } from "react"
import { GlassButton, GlassCard, PageContainer } from "@/components/glass-ui"
import { ThumbsUpIcon, ThumbsDownIcon } from "@/components/service-icons"
import { cn } from "@/lib/utils"

interface RatingScreenProps {
  onComplete: () => void
}

export function RatingScreen({ onComplete }: RatingScreenProps) {
  const [rating, setRating] = useState<"up" | "down" | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    setSubmitted(true)
    setTimeout(() => {
      onComplete()
    }, 2000)
  }

  if (submitted) {
    return (
      <PageContainer className="flex flex-col items-center justify-center">
        <div className="animate-bounce mb-6">
          <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center">
            <svg className="w-14 h-14 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Thank You!</h2>
        <p className="text-muted-foreground text-center">Your feedback helps improve our service.</p>
      </PageContainer>
    )
  }

  return (
    <PageContainer className="flex flex-col items-center justify-center p-6">
      {/* Success Icon */}
      <div className="mb-6">
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
          <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-foreground mb-2">Payment Successful!</h2>
      <p className="text-muted-foreground text-center mb-8">
        How was your experience with Suresh?
      </p>

      {/* Rating Card */}
      <GlassCard className="w-full max-w-sm mb-8">
        <div className="flex items-center justify-center gap-8 py-4">
          {/* Thumbs Up */}
          <button
            onClick={() => setRating("up")}
            className={cn(
              "flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-200 press-scale",
              rating === "up" 
                ? "bg-primary/20 ring-2 ring-primary" 
                : "hover:bg-muted/50"
            )}
          >
            <div className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center transition-colors",
              rating === "up" ? "bg-primary" : "bg-muted"
            )}>
              <ThumbsUpIcon className={cn(
                "w-8 h-8",
                rating === "up" ? "text-primary-foreground" : "text-muted-foreground"
              )} />
            </div>
            <span className={cn(
              "font-medium",
              rating === "up" ? "text-primary" : "text-muted-foreground"
            )}>
              Great
            </span>
          </button>

          {/* Divider */}
          <div className="h-20 w-px bg-border" />

          {/* Thumbs Down */}
          <button
            onClick={() => setRating("down")}
            className={cn(
              "flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-200 press-scale",
              rating === "down" 
                ? "bg-destructive/20 ring-2 ring-destructive" 
                : "hover:bg-muted/50"
            )}
          >
            <div className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center transition-colors",
              rating === "down" ? "bg-destructive" : "bg-muted"
            )}>
              <ThumbsDownIcon className={cn(
                "w-8 h-8",
                rating === "down" ? "text-destructive-foreground" : "text-muted-foreground"
              )} />
            </div>
            <span className={cn(
              "font-medium",
              rating === "down" ? "text-destructive" : "text-muted-foreground"
            )}>
              Poor
            </span>
          </button>
        </div>
      </GlassCard>

      {/* Submit Button */}
      <div className="w-full max-w-sm space-y-3">
        <GlassButton
          variant="primary"
          size="xl"
          onClick={handleSubmit}
          disabled={!rating}
        >
          Submit Rating
        </GlassButton>
        
        <button
          onClick={onComplete}
          className="w-full text-center text-muted-foreground text-sm py-2"
        >
          Skip for now
        </button>
      </div>
    </PageContainer>
  )
}
