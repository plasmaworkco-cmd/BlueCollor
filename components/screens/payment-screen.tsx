"use client"

import { useState } from "react"
import { GlassButton, GlassCard, PageContainer, Header, BottomPanel } from "@/components/glass-ui"
import { cn } from "@/lib/utils"

interface PaymentScreenProps {
  onBack: () => void
  onComplete: () => void
}

const paymentMethods = [
  { id: "upi", name: "UPI", icon: "U" },
  { id: "cash", name: "Cash", icon: "C" },
  { id: "card", name: "Card", icon: "D" },
]

export function PaymentScreen({ onBack, onComplete }: PaymentScreenProps) {
  const [selectedMethod, setSelectedMethod] = useState("upi")

  const serviceAmount = 300
  const hours = 2
  const total = serviceAmount * hours

  return (
    <PageContainer hasBottomPanel>
      <Header title="Payment" onBack={onBack} />
      
      <div className="p-4 space-y-4">
        {/* Service Summary */}
        <GlassCard>
          <h3 className="font-semibold text-foreground mb-4">Service Summary</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Service</span>
              <span className="text-foreground">Plumber</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Worker</span>
              <span className="text-foreground">Suresh Kumar</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Rate</span>
              <span className="text-foreground">Rs {serviceAmount}/hr</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Duration</span>
              <span className="text-foreground">{hours} hours</span>
            </div>
            
            <div className="border-t border-border pt-3 mt-3">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-foreground">Total</span>
                <span className="text-2xl font-bold text-primary">Rs {total}</span>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Payment Methods */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">Payment Method</h3>
          
          <div className="space-y-3">
            {paymentMethods.map((method) => (
              <GlassCard
                key={method.id}
                className={cn(
                  "cursor-pointer transition-all duration-200",
                  selectedMethod === method.id && "ring-2 ring-primary bg-primary/5"
                )}
                onClick={() => setSelectedMethod(method.id)}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg",
                    selectedMethod === method.id 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted text-muted-foreground"
                  )}>
                    {method.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{method.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {method.id === "upi" && "Pay via UPI apps"}
                      {method.id === "cash" && "Pay cash to worker"}
                      {method.id === "card" && "Credit / Debit card"}
                    </p>
                  </div>
                  <div className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center",
                    selectedMethod === method.id 
                      ? "border-primary bg-primary" 
                      : "border-muted-foreground"
                  )}>
                    {selectedMethod === method.id && (
                      <div className="w-3 h-3 rounded-full bg-primary-foreground" />
                    )}
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Tip Section */}
        <GlassCard>
          <h3 className="font-semibold text-foreground mb-3">Add Tip (Optional)</h3>
          <div className="flex gap-2">
            {[0, 20, 50, 100].map((tip) => (
              <button
                key={tip}
                className="flex-1 py-2 rounded-xl glass text-sm font-medium text-foreground hover:bg-primary/10 transition-colors"
              >
                {tip === 0 ? "No Tip" : `Rs ${tip}`}
              </button>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Bottom Panel */}
      <BottomPanel>
        <div className="flex justify-between items-center mb-4">
          <span className="text-muted-foreground">Total Amount</span>
          <span className="text-2xl font-bold text-primary">Rs {total}</span>
        </div>
        <GlassButton
          variant="primary"
          size="xl"
          onClick={onComplete}
        >
          Pay Rs {total}
        </GlassButton>
      </BottomPanel>
    </PageContainer>
  )
}
