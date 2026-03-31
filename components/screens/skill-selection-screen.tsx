"use client"

import { useState } from "react"
import { GlassButton, ServiceCard, PageContainer, Header } from "@/components/glass-ui"
import { 
  PlumberIcon, 
  ElectricianIcon, 
  DriverIcon, 
  CleanerIcon, 
  CarpenterIcon, 
  PainterIcon,
  ACRepairIcon
} from "@/components/service-icons"

interface SkillSelectionScreenProps {
  onBack: () => void
  onComplete: (skills: string[]) => void
}

const skills = [
  { id: "plumber", label: "Plumber", icon: PlumberIcon },
  { id: "electrician", label: "Electrician", icon: ElectricianIcon },
  { id: "driver", label: "Driver", icon: DriverIcon },
  { id: "cleaner", label: "Cleaner", icon: CleanerIcon },
  { id: "carpenter", label: "Carpenter", icon: CarpenterIcon },
  { id: "painter", label: "Painter", icon: PainterIcon },
  { id: "ac_repair", label: "AC Repair", icon: ACRepairIcon },
]

export function SkillSelectionScreen({ onBack, onComplete }: SkillSelectionScreenProps) {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])

  const toggleSkill = (skillId: string) => {
    setSelectedSkills(prev => 
      prev.includes(skillId)
        ? prev.filter(s => s !== skillId)
        : [...prev, skillId]
    )
  }

  return (
    <PageContainer hasBottomPanel>
      <Header title="Select Your Skills" onBack={onBack} />
      
      <div className="p-4">
        <p className="text-muted-foreground text-center mb-6">
          Choose all the services you can provide
        </p>

        <div className="grid grid-cols-2 gap-4">
          {skills.map((skill) => {
            const Icon = skill.icon
            return (
              <ServiceCard
                key={skill.id}
                icon={<Icon />}
                label={skill.label}
                selected={selectedSkills.includes(skill.id)}
                onClick={() => toggleSkill(skill.id)}
              />
            )
          })}
        </div>
      </div>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 glass-solid p-4 pb-8">
        <GlassButton
          variant="primary"
          size="xl"
          onClick={() => onComplete(selectedSkills)}
          disabled={selectedSkills.length === 0}
        >
          Continue ({selectedSkills.length} selected)
        </GlassButton>
      </div>
    </PageContainer>
  )
}
