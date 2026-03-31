"use client"

import { useState } from "react"
import { GlassButton, GlassInput, PageContainer, Header } from "@/components/glass-ui"

interface LoginScreenProps {
  onBack: () => void
  onLogin: (phone: string) => void
}

export function LoginScreen({ onBack, onLogin }: LoginScreenProps) {
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [otpSent, setOtpSent] = useState(false)

  const handleSendOtp = () => {
    if (phone.length >= 10) {
      setOtpSent(true)
    }
  }

  const handleVerify = () => {
    if (otp.length === 4) {
      onLogin(phone)
    }
  }

  return (
    <PageContainer>
      <Header title="Login" onBack={onBack} />
      
      <div className="flex-1 flex flex-col justify-center p-6">
        {/* Phone Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-full glass flex items-center justify-center">
            <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-center text-foreground mb-2">
          {otpSent ? "Enter OTP" : "Enter Phone Number"}
        </h2>
        <p className="text-muted-foreground text-center mb-8">
          {otpSent 
            ? `We sent a code to +91 ${phone}`
            : "We will send you a verification code"
          }
        </p>

        <div className="space-y-4 mb-8">
          {!otpSent ? (
            <div className="flex items-center gap-2">
              <div className="glass rounded-2xl px-4 py-4 text-lg font-semibold text-foreground">
                +91
              </div>
              <GlassInput
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                className="flex-1"
              />
            </div>
          ) : (
            <div className="flex justify-center gap-3">
              {[0, 1, 2, 3].map((i) => (
                <input
                  key={i}
                  type="text"
                  maxLength={1}
                  value={otp[i] || ""}
                  onChange={(e) => {
                    const newOtp = otp.split("")
                    newOtp[i] = e.target.value
                    setOtp(newOtp.join(""))
                    if (e.target.value && e.target.nextElementSibling) {
                      (e.target.nextElementSibling as HTMLInputElement).focus()
                    }
                  }}
                  className="w-14 h-16 text-center text-2xl font-bold glass rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              ))}
            </div>
          )}
        </div>

        {!otpSent ? (
          <GlassButton
            variant="primary"
            size="xl"
            onClick={handleSendOtp}
            disabled={phone.length < 10}
          >
            Send OTP
          </GlassButton>
        ) : (
          <>
            <GlassButton
              variant="primary"
              size="xl"
              onClick={handleVerify}
              disabled={otp.length < 4}
            >
              Verify
            </GlassButton>
            <button
              onClick={() => setOtpSent(false)}
              className="mt-4 text-primary font-medium text-center w-full"
            >
              Change Number
            </button>
          </>
        )}
      </div>
    </PageContainer>
  )
}
