import { cn } from "@/lib/utils"

type BadgeVariant = "default" | "primary" | "success" | "warning" | "muted"

const variants: Record<BadgeVariant, string> = {
  default: "bg-canvas text-foreground border-line",
  primary: "bg-primary-light text-primary border-primary/20",
  success: "bg-primary-light text-primary border-primary/20",
  warning: "bg-amber-50 text-amber-700 border-amber-200",
  muted: "bg-canvas text-muted border-line",
}

export default function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
