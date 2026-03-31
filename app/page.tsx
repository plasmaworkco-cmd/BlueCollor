"use client"

import { useState } from "react"
import { SplashScreen } from "@/components/screens/splash-screen"
import { LoginScreen } from "@/components/screens/login-screen"
import { SelfieScreen } from "@/components/screens/selfie-screen"
import { SkillSelectionScreen } from "@/components/screens/skill-selection-screen"
import { AadhaarScreen } from "@/components/screens/aadhaar-screen"
import { WorkerHomeScreen } from "@/components/screens/worker-home-screen"
import { CustomerHomeScreen } from "@/components/screens/customer-home-screen"
import { WorkerListScreen } from "@/components/screens/worker-list-screen"
import { TrackingScreen } from "@/components/screens/tracking-screen"
import { PaymentScreen } from "@/components/screens/payment-screen"
import { RatingScreen } from "@/components/screens/rating-screen"

type Screen = 
  | "splash"
  | "login"
  | "user-type"
  | "selfie"
  | "skills"
  | "aadhaar"
  | "worker-home"
  | "customer-home"
  | "worker-list"
  | "tracking"
  | "payment"
  | "rating"

type UserType = "worker" | "customer" | null

export default function LocalHelpApp() {
  const [screen, setScreen] = useState<Screen>("splash")
  const [userType, setUserType] = useState<UserType>(null)
  const [selectedService, setSelectedService] = useState<string>("")
  const [selectedWorker, setSelectedWorker] = useState<string>("")

  // Navigation handlers
  const handleLanguageSelect = () => {
    setScreen("login")
  }

  const handleLogin = () => {
    setScreen("user-type")
  }

  const handleSelectUserType = (type: UserType) => {
    setUserType(type)
    if (type === "worker") {
      setScreen("selfie")
    } else {
      setScreen("customer-home")
    }
  }

  const handleSelfieComplete = () => {
    setScreen("skills")
  }

  const handleSkillsComplete = () => {
    setScreen("aadhaar")
  }

  const handleAadhaarComplete = () => {
    setScreen("worker-home")
  }

  const handleSelectService = (service: string) => {
    setSelectedService(service)
    setScreen("worker-list")
  }

  const handleSelectWorker = (workerId: string) => {
    setSelectedWorker(workerId)
    setScreen("tracking")
  }

  const handleTrackingComplete = () => {
    setScreen("payment")
  }

  const handlePaymentComplete = () => {
    setScreen("rating")
  }

  const handleRatingComplete = () => {
    setScreen("customer-home")
  }

  const handleLogout = () => {
    setUserType(null)
    setScreen("splash")
  }

  const goBack = () => {
    switch (screen) {
      case "login":
        setScreen("splash")
        break
      case "user-type":
        setScreen("login")
        break
      case "selfie":
        setScreen("user-type")
        break
      case "skills":
        setScreen("selfie")
        break
      case "aadhaar":
        setScreen("skills")
        break
      case "worker-list":
        setScreen("customer-home")
        break
      case "tracking":
        setScreen("worker-list")
        break
      case "payment":
        setScreen("tracking")
        break
      default:
        break
    }
  }

  // Render screens
  switch (screen) {
    case "splash":
      return <SplashScreen onSelectLanguage={handleLanguageSelect} />
    
    case "login":
      return <LoginScreen onBack={goBack} onLogin={handleLogin} />
    
    case "user-type":
      return <UserTypeScreen onSelectType={handleSelectUserType} onBack={goBack} />
    
    case "selfie":
      return <SelfieScreen onBack={goBack} onComplete={handleSelfieComplete} />
    
    case "skills":
      return <SkillSelectionScreen onBack={goBack} onComplete={handleSkillsComplete} />
    
    case "aadhaar":
      return <AadhaarScreen onBack={goBack} onComplete={handleAadhaarComplete} />
    
    case "worker-home":
      return <WorkerHomeScreen onLogout={handleLogout} />
    
    case "customer-home":
      return <CustomerHomeScreen onSelectService={handleSelectService} onLogout={handleLogout} />
    
    case "worker-list":
      return (
        <WorkerListScreen 
          service={selectedService} 
          onBack={goBack} 
          onSelectWorker={handleSelectWorker}
        />
      )
    
    case "tracking":
      return (
        <TrackingScreen 
          workerId={selectedWorker} 
          onBack={goBack} 
          onComplete={handleTrackingComplete}
        />
      )
    
    case "payment":
      return <PaymentScreen onBack={goBack} onComplete={handlePaymentComplete} />
    
    case "rating":
      return <RatingScreen onComplete={handleRatingComplete} />
    
    default:
      return <SplashScreen onSelectLanguage={handleLanguageSelect} />
  }
}

// User Type Selection Screen
interface UserTypeScreenProps {
  onSelectType: (type: UserType) => void
  onBack: () => void
}

function UserTypeScreen({ onSelectType, onBack }: UserTypeScreenProps) {
  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      {/* Header */}
      <header className="glass-solid px-4 py-3 flex items-center gap-4">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center press-scale"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="flex-1 text-lg font-semibold text-foreground">Choose Your Role</h1>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <h2 className="text-2xl font-bold text-foreground mb-2 text-center">
          How would you like to use LocalHelp?
        </h2>
        <p className="text-muted-foreground text-center mb-12">
          You can always change this later
        </p>

        <div className="w-full max-w-sm space-y-4">
          {/* Worker Option */}
          <button
            onClick={() => onSelectType("worker")}
            className="w-full glass rounded-2xl p-6 flex items-center gap-4 press-scale transition-all hover:ring-2 hover:ring-primary"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-lg text-foreground">I am a Worker</h3>
              <p className="text-sm text-muted-foreground">Find jobs and earn money</p>
            </div>
            <svg className="w-6 h-6 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Customer Option */}
          <button
            onClick={() => onSelectType("customer")}
            className="w-full glass rounded-2xl p-6 flex items-center gap-4 press-scale transition-all hover:ring-2 hover:ring-primary"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-lg text-foreground">I need Help</h3>
              <p className="text-sm text-muted-foreground">Find trusted workers nearby</p>
            </div>
            <svg className="w-6 h-6 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
