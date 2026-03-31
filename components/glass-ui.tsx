"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

// Glass Card Component
interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "subtle" | "solid"
}

export function GlassCard({ className, variant = "default", ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-4",
        variant === "default" && "glass",
        variant === "subtle" && "glass-subtle",
        variant === "solid" && "glass-solid",
        className
      )}
      {...props}
    />
  )
}

// Glass Button Component
interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost"
  size?: "sm" | "md" | "lg" | "xl"
}

export function GlassButton({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: GlassButtonProps) {
  return (
    <button
      className={cn(
        "font-semibold rounded-2xl press-scale transition-all duration-200 flex items-center justify-center gap-2",
        // Variants
        variant === "primary" && "bg-primary text-primary-foreground shadow-lg hover:glow-primary",
        variant === "secondary" && "glass text-foreground",
        variant === "ghost" && "bg-transparent text-foreground hover:bg-muted/50",
        // Sizes - keeping things BIG for accessibility
        size === "sm" && "px-4 py-2 text-sm min-h-[40px]",
        size === "md" && "px-6 py-3 text-base min-h-[48px]",
        size === "lg" && "px-8 py-4 text-lg min-h-[56px]",
        size === "xl" && "px-10 py-5 text-xl min-h-[64px] w-full",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

// Glass Input Component
interface GlassInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode
}

export function GlassInput({ className, icon, ...props }: GlassInputProps) {
  return (
    <div className="relative">
      {icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
          {icon}
        </div>
      )}
      <input
        className={cn(
          "w-full glass rounded-2xl px-5 py-4 text-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[56px]",
          icon && "pl-12",
          className
        )}
        {...props}
      />
    </div>
  )
}

// Service Card Component
interface ServiceCardProps extends React.HTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode
  label: string
  selected?: boolean
}

export function ServiceCard({ icon, label, selected, className, ...props }: ServiceCardProps) {
  return (
    <button
      className={cn(
        "glass rounded-2xl p-4 flex flex-col items-center justify-center gap-2 min-h-[100px] press-scale transition-all duration-200",
        selected && "ring-2 ring-primary glow-primary bg-primary/10",
        className
      )}
      {...props}
    >
      <div className="text-3xl">{icon}</div>
      <span className="text-sm font-medium text-foreground text-center">{label}</span>
    </button>
  )
}

// Profile Card Component
interface ProfileCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string
  skill: string
  price: string
  rating: number
  verified?: boolean
  image?: string
}

export function ProfileCard({
  name,
  skill,
  price,
  rating,
  verified,
  image,
  className,
  ...props
}: ProfileCardProps) {
  return (
    <div
      className={cn(
        "glass rounded-2xl p-4 flex items-center gap-4 press-scale cursor-pointer",
        className
      )}
      {...props}
    >
      <div className="relative">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center overflow-hidden">
          {image ? (
            <img src={image} alt={name} className="w-full h-full object-cover" />
          ) : (
            <svg className="w-8 h-8 text-muted-foreground" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          )}
        </div>
        {verified && (
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground truncate">{name}</h3>
        <p className="text-sm text-muted-foreground">{skill}</p>
        <div className="flex items-center gap-1 mt-1">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={cn("w-4 h-4", i < rating ? "text-yellow-500" : "text-muted")}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      </div>
      <div className="bg-primary/10 px-3 py-1 rounded-full">
        <span className="text-primary font-bold text-sm">{price}</span>
      </div>
    </div>
  )
}

// Bottom Panel Component
interface BottomPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function BottomPanel({ children, className, ...props }: BottomPanelProps) {
  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 glass-solid rounded-t-3xl p-4 pb-8 safe-area-inset-bottom",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

// Page Container Component
interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  hasBottomPanel?: boolean
}

export function PageContainer({ children, hasBottomPanel, className, ...props }: PageContainerProps) {
  return (
    <div
      className={cn(
        "min-h-screen gradient-bg",
        hasBottomPanel && "pb-32",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

// Header Component
interface HeaderProps {
  title?: string
  onBack?: () => void
  rightAction?: React.ReactNode
}

export function Header({ title, onBack, rightAction }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 glass-solid px-4 py-3 flex items-center gap-4">
      {onBack && (
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center press-scale"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}
      {title && <h1 className="flex-1 text-lg font-semibold text-foreground">{title}</h1>}
      {rightAction && <div>{rightAction}</div>}
    </header>
  )
}
