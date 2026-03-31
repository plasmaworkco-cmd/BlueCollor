"use client"

import { useState, useRef } from "react"
import { GlassButton, PageContainer, Header } from "@/components/glass-ui"
import { CameraIcon, CheckCircleIcon } from "@/components/service-icons"

interface SelfieScreenProps {
  onBack: () => void
  onComplete: () => void
}

export function SelfieScreen({ onBack, onComplete }: SelfieScreenProps) {
  const [captured, setCaptured] = useState(false)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleCapture = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setImageUrl(url)
      setCaptured(true)
    }
  }

  const handleRetake = () => {
    setCaptured(false)
    setImageUrl(null)
  }

  return (
    <PageContainer>
      <Header title="Take Selfie" onBack={onBack} />
      
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        {/* Camera Frame */}
        <div className="relative mb-8">
          {/* Outer glow */}
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl scale-110" />
          
          {/* Glass frame */}
          <div className="relative w-64 h-64 rounded-full glass overflow-hidden flex items-center justify-center">
            {captured && imageUrl ? (
              <img 
                src={imageUrl} 
                alt="Selfie" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-4 text-muted-foreground">
                <CameraIcon className="w-16 h-16" />
                <span className="text-sm">Position your face here</span>
              </div>
            )}
          </div>
          
          {/* Corner guides */}
          {!captured && (
            <>
              <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-2xl" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-2xl" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-2xl" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-2xl" />
            </>
          )}
          
          {/* Check mark for captured */}
          {captured && (
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
              <CheckCircleIcon className="w-8 h-8 text-primary-foreground" />
            </div>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="user"
          onChange={handleFileChange}
          className="hidden"
        />

        <p className="text-muted-foreground text-center mb-8 max-w-xs">
          {captured 
            ? "Looking good! Your photo will be used for verification."
            : "Take a clear selfie. This helps customers recognize you."
          }
        </p>

        <div className="w-full max-w-xs space-y-3">
          {!captured ? (
            <GlassButton
              variant="primary"
              size="xl"
              onClick={handleCapture}
            >
              <CameraIcon className="w-6 h-6" />
              Take Photo
            </GlassButton>
          ) : (
            <>
              <GlassButton
                variant="primary"
                size="xl"
                onClick={onComplete}
              >
                Continue
              </GlassButton>
              <GlassButton
                variant="secondary"
                size="lg"
                onClick={handleRetake}
                className="w-full"
              >
                Retake Photo
              </GlassButton>
            </>
          )}
        </div>
      </div>
    </PageContainer>
  )
}
