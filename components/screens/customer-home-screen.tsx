"use client"

import { GlassCard, ServiceCard, PageContainer } from "@/components/glass-ui"
import { 
  PlumberIcon, 
  ElectricianIcon, 
  DriverIcon, 
  CleanerIcon, 
  CarpenterIcon, 
  PainterIcon,
  ACRepairIcon,
  LocationIcon
} from "@/components/service-icons"

interface CustomerHomeScreenProps {
  onSelectService: (service: string) => void
  onLogout: () => void
  customerName?: string
}

const services = [
  { id: "plumber", label: "Plumber", icon: PlumberIcon },
  { id: "electrician", label: "Electrician", icon: ElectricianIcon },
  { id: "driver", label: "Driver", icon: DriverIcon },
  { id: "cleaner", label: "Cleaner", icon: CleanerIcon },
  { id: "carpenter", label: "Carpenter", icon: CarpenterIcon },
  { id: "painter", label: "Painter", icon: PainterIcon },
  { id: "ac_repair", label: "AC Repair", icon: ACRepairIcon },
]

export function CustomerHomeScreen({ onSelectService, onLogout, customerName = "Guest" }: CustomerHomeScreenProps) {
  return (
    <PageContainer>
      {/* Header */}
      <header className="glass-solid px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-primary font-bold text-lg">
              {customerName[0]}
            </span>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Hello</p>
            <p className="font-semibold text-foreground">{customerName}</p>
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

      {/* Location */}
      <div className="p-4">
        <GlassCard className="flex items-center gap-3">
          <LocationIcon className="text-primary" />
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Your Location</p>
            <p className="font-medium text-foreground">Koramangala, Bangalore</p>
          </div>
          <button className="text-primary text-sm font-medium">Change</button>
        </GlassCard>
      </div>

      {/* Services */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-foreground mb-4">What do you need?</h2>
        
        <div className="grid grid-cols-2 gap-4">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <ServiceCard
                key={service.id}
                icon={<Icon />}
                label={service.label}
                onClick={() => onSelectService(service.id)}
              />
            )
          })}
        </div>
      </div>

      {/* Recent Workers */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-foreground mb-4">Recent Workers</h2>
        
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {[
            { name: "Suresh", skill: "Plumber", rating: 4.8 },
            { name: "Mahesh", skill: "Electrician", rating: 4.5 },
            { name: "Kumar", skill: "Driver", rating: 4.9 },
          ].map((worker) => (
            <GlassCard key={worker.name} className="flex-shrink-0 w-32 text-center">
              <div className="w-12 h-12 rounded-full bg-muted mx-auto mb-2 flex items-center justify-center">
                <span className="text-lg font-bold text-muted-foreground">{worker.name[0]}</span>
              </div>
              <p className="font-medium text-foreground text-sm">{worker.name}</p>
              <p className="text-xs text-muted-foreground">{worker.skill}</p>
              <p className="text-xs text-primary mt-1">{worker.rating} stars</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </PageContainer>
  )
}
