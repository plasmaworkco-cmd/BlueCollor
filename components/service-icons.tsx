import { cn } from "@/lib/utils"

interface IconProps {
  className?: string
}

export function PlumberIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-10 h-10", className)} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 16h8v4h-8v-4z" fill="#22C55E"/>
      <path d="M16 20v16" stroke="#22C55E" strokeWidth="3" strokeLinecap="round"/>
      <path d="M12 36h8" stroke="#22C55E" strokeWidth="3" strokeLinecap="round"/>
      <path d="M28 12h8v4h-8v-4z" fill="#22C55E"/>
      <path d="M32 16v20" stroke="#22C55E" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="32" cy="36" r="4" stroke="#22C55E" strokeWidth="2"/>
    </svg>
  )
}

export function ElectricianIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-10 h-10", className)} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M26 6L14 26h8l-4 16 14-22h-9l3-14z" fill="#22C55E"/>
    </svg>
  )
}

export function DriverIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-10 h-10", className)} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="18" width="32" height="14" rx="3" fill="#22C55E"/>
      <path d="M12 18V14a4 4 0 014-4h16a4 4 0 014 4v4" stroke="#22C55E" strokeWidth="2"/>
      <circle cx="14" cy="36" r="4" fill="#22C55E"/>
      <circle cx="34" cy="36" r="4" fill="#22C55E"/>
      <rect x="20" y="14" width="8" height="6" rx="1" fill="white" fillOpacity="0.5"/>
    </svg>
  )
}

export function CleanerIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-10 h-10", className)} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 8v28" stroke="#22C55E" strokeWidth="3" strokeLinecap="round"/>
      <path d="M16 40h16" stroke="#22C55E" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="24" cy="12" rx="8" ry="4" fill="#22C55E"/>
      <path d="M16 36l-4-8M32 36l4-8" stroke="#22C55E" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

export function CarpenterIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-10 h-10", className)} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="20" width="32" height="4" fill="#22C55E"/>
      <path d="M18 20V8h4v12M26 20V8h4v12" stroke="#22C55E" strokeWidth="2"/>
      <path d="M12 28l4-4M16 32l4-4M20 36l4-4" stroke="#22C55E" strokeWidth="2" strokeLinecap="round"/>
      <rect x="28" y="28" width="8" height="12" rx="1" fill="#22C55E"/>
    </svg>
  )
}

export function PainterIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-10 h-10", className)} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="8" width="16" height="8" rx="2" fill="#22C55E"/>
      <path d="M20 16v4h8v-4" stroke="#22C55E" strokeWidth="2"/>
      <path d="M24 20v16" stroke="#22C55E" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="24" cy="38" rx="6" ry="3" fill="#22C55E"/>
    </svg>
  )
}

export function ACRepairIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-10 h-10", className)} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="12" width="32" height="20" rx="3" fill="#22C55E"/>
      <path d="M12 18h24M12 24h24" stroke="white" strokeWidth="2" strokeOpacity="0.5"/>
      <path d="M16 36v4M24 36v4M32 36v4" stroke="#22C55E" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-6 h-6", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  )
}

export function LocationIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-6 h-6", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}

export function CameraIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-8 h-8", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}

export function UploadIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-8 h-8", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
  )
}

export function CheckCircleIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-6 h-6", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

export function ThumbsUpIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-12 h-12", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
    </svg>
  )
}

export function ThumbsDownIcon({ className }: IconProps) {
  return (
    <svg className={cn("w-12 h-12", className)} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .905-.405.905-.904 0-.715.211-1.413.608-2.008L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5" />
    </svg>
  )
}
