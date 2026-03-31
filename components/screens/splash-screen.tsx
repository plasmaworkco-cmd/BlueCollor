"use client"

import { GlassButton, PageContainer } from "@/components/glass-ui"
import { cn } from "@/lib/utils"

interface SplashScreenProps {
  onSelectLanguage: (lang: string) => void
}

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "mr", label: "मराठी" },
]

export function SplashScreen({ onSelectLanguage }: SplashScreenProps) {
  return (
    <PageContainer className="flex flex-col items-center justify-center p-6">
      {/* Logo */}
      <div className="mb-8 animate-bounce">
        <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center shadow-xl">
          <svg className="w-14 h-14 text-primary-foreground" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
        </div>
      </div>
      
      {/* App Name */}
      <h1 className="text-3xl font-bold text-foreground mb-2">BlueColor</h1>
      <p className="text-muted-foreground text-center mb-12">
        Find trusted workers near you
      </p>
      
      {/* Language Selection */}
      <div className="w-full max-w-sm">
        <p className="text-center text-muted-foreground mb-4">Select Language</p>
        <div className="grid grid-cols-2 gap-3">
          {languages.map((lang, index) => (
            <GlassButton
              key={lang.code}
              variant="secondary"
              size="lg"
              onClick={() => onSelectLanguage(lang.code)}
              className={cn(
                "animate-fade-in",
                `animation-delay-${index * 100}`
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {lang.label}
            </GlassButton>
          ))}
        </div>
      </div>
    </PageContainer>
  )
}
