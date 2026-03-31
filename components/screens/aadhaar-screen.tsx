"use client"

import { useState, useRef } from "react"
import { GlassButton, GlassCard, PageContainer, Header } from "@/components/glass-ui"
import { UploadIcon, CheckCircleIcon } from "@/components/service-icons"
import { cn } from "@/lib/utils"

interface AadhaarScreenProps {
  onBack: () => void
  onComplete: () => void
}

export function AadhaarScreen({ onBack, onComplete }: AadhaarScreenProps) {
  const [frontUploaded, setFrontUploaded] = useState(false)
  const [backUploaded, setBackUploaded] = useState(false)
  const frontInputRef = useRef<HTMLInputElement>(null)
  const backInputRef = useRef<HTMLInputElement>(null)

  const handleFrontUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFrontUploaded(true)
    }
  }

  const handleBackUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setBackUploaded(true)
    }
  }

  return (
    <PageContainer hasBottomPanel>
      <Header title="Upload Aadhaar" onBack={onBack} />
      
      <div className="p-4">
        <p className="text-muted-foreground text-center mb-8">
          Upload both sides of your Aadhaar card for verification
        </p>

        {/* Front Side */}
        <GlassCard 
          className={cn(
            "mb-4 cursor-pointer transition-all duration-200",
            frontUploaded && "ring-2 ring-primary"
          )}
          onClick={() => frontInputRef.current?.click()}
        >
          <input
            ref={frontInputRef}
            type="file"
            accept="image/*"
            onChange={handleFrontUpload}
            className="hidden"
          />
          <div className="flex items-center gap-4 py-4">
            <div className={cn(
              "w-16 h-16 rounded-2xl flex items-center justify-center",
              frontUploaded ? "bg-primary/20" : "bg-muted/50"
            )}>
              {frontUploaded ? (
                <CheckCircleIcon className="w-8 h-8 text-primary" />
              ) : (
                <UploadIcon className="w-8 h-8 text-muted-foreground" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Front Side</h3>
              <p className="text-sm text-muted-foreground">
                {frontUploaded ? "Uploaded successfully" : "Tap to upload"}
              </p>
            </div>
            {!frontUploaded && (
              <svg className="w-6 h-6 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </div>
        </GlassCard>

        {/* Back Side */}
        <GlassCard 
          className={cn(
            "cursor-pointer transition-all duration-200",
            backUploaded && "ring-2 ring-primary"
          )}
          onClick={() => backInputRef.current?.click()}
        >
          <input
            ref={backInputRef}
            type="file"
            accept="image/*"
            onChange={handleBackUpload}
            className="hidden"
          />
          <div className="flex items-center gap-4 py-4">
            <div className={cn(
              "w-16 h-16 rounded-2xl flex items-center justify-center",
              backUploaded ? "bg-primary/20" : "bg-muted/50"
            )}>
              {backUploaded ? (
                <CheckCircleIcon className="w-8 h-8 text-primary" />
              ) : (
                <UploadIcon className="w-8 h-8 text-muted-foreground" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Back Side</h3>
              <p className="text-sm text-muted-foreground">
                {backUploaded ? "Uploaded successfully" : "Tap to upload"}
              </p>
            </div>
            {!backUploaded && (
              <svg className="w-6 h-6 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </div>
        </GlassCard>

        {/* Info Note */}
        <div className="mt-6 p-4 rounded-2xl bg-primary/10 border border-primary/20">
          <p className="text-sm text-foreground text-center">
            Your documents are secure and will only be used for verification purposes.
          </p>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 glass-solid p-4 pb-8">
        <GlassButton
          variant="primary"
          size="xl"
          onClick={onComplete}
          disabled={!frontUploaded || !backUploaded}
        >
          Complete Registration
        </GlassButton>
      </div>
    </PageContainer>
  )
}
