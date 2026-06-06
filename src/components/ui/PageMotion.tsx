import { cn } from "@/lib/utils"

interface FadeInProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

/** Fade + slide up on mount */
export function FadeIn({
  children,
  className,
  delay = 0,
}: FadeInProps) {
  return (
    <div
      className={cn("animate-fade-up opacity-0", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

interface StaggerItemProps {
  children: React.ReactNode
  index: number
  className?: string
  step?: number
}

/** Staggered fade-up — use inside grids/lists */
export function StaggerItem({
  children,
  index,
  className,
  step = 70,
}: StaggerItemProps) {
  return (
    <div
      className={cn("animate-fade-up opacity-0", className)}
      style={{ animationDelay: `${index * step}ms` }}
    >
      {children}
    </div>
  )
}

interface PageSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function PageSection({ children, className, delay = 0 }: PageSectionProps) {
  return (
    <FadeIn delay={delay} className={className}>
      {children}
    </FadeIn>
  )
}
