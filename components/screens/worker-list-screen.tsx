"use client"

import { ProfileCard, PageContainer, Header, GlassCard } from "@/components/glass-ui"

interface WorkerListScreenProps {
  service: string
  onBack: () => void
  onSelectWorker: (workerId: string) => void
}

const workers = [
  { id: "1", name: "Suresh Kumar", skill: "Plumber", price: "Rs 300/hr", rating: 5, verified: true },
  { id: "2", name: "Mahesh Singh", skill: "Plumber", price: "Rs 250/hr", rating: 4, verified: true },
  { id: "3", name: "Rajesh Verma", skill: "Plumber", price: "Rs 350/hr", rating: 5, verified: true },
  { id: "4", name: "Anil Sharma", skill: "Plumber", price: "Rs 200/hr", rating: 4, verified: false },
  { id: "5", name: "Vijay Patel", skill: "Plumber", price: "Rs 280/hr", rating: 3, verified: true },
]

const serviceNames: Record<string, string> = {
  plumber: "Plumber",
  electrician: "Electrician",
  driver: "Driver",
  cleaner: "Cleaner",
  carpenter: "Carpenter",
  painter: "Painter",
  ac_repair: "AC Repair",
}

export function WorkerListScreen({ service, onBack, onSelectWorker }: WorkerListScreenProps) {
  const serviceName = serviceNames[service] || service

  return (
    <PageContainer>
      <Header title={`${serviceName}s Near You`} onBack={onBack} />
      
      {/* Filters */}
      <div className="p-4 flex gap-2 overflow-x-auto scrollbar-hide">
        <GlassCard className="flex-shrink-0 px-4 py-2 cursor-pointer">
          <span className="text-sm font-medium text-foreground">Verified</span>
        </GlassCard>
        <GlassCard className="flex-shrink-0 px-4 py-2 cursor-pointer bg-primary/10 ring-1 ring-primary">
          <span className="text-sm font-medium text-primary">Price: Low to High</span>
        </GlassCard>
        <GlassCard className="flex-shrink-0 px-4 py-2 cursor-pointer">
          <span className="text-sm font-medium text-foreground">Rating</span>
        </GlassCard>
      </div>

      {/* Results Count */}
      <div className="px-4 py-2">
        <p className="text-sm text-muted-foreground">{workers.length} workers available</p>
      </div>

      {/* Worker List */}
      <div className="p-4 space-y-3">
        {workers.map((worker) => (
          <ProfileCard
            key={worker.id}
            name={worker.name}
            skill={serviceName}
            price={worker.price}
            rating={worker.rating}
            verified={worker.verified}
            onClick={() => onSelectWorker(worker.id)}
          />
        ))}
      </div>
    </PageContainer>
  )
}
