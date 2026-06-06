import { forwardRef, type ButtonHTMLAttributes } from "react"
import { Link, type LinkProps } from "react-router-dom"
import { cn } from "@/lib/utils"

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger"
type ButtonSize = "sm" | "md" | "lg"

export const buttonStyles = {
  base: "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
  variant: {
    primary:
      "bg-primary text-white hover:bg-primary-dark shadow-sm active:scale-[0.98]",
    secondary:
      "border border-primary bg-surface text-primary hover:bg-primary-light active:scale-[0.98]",
    ghost: "text-foreground hover:bg-primary-light/60 active:scale-[0.98]",
    danger: "bg-error text-white hover:bg-error/90 shadow-sm active:scale-[0.98]",
  } satisfies Record<ButtonVariant, string>,
  size: {
    sm: "h-9 px-3.5 text-xs gap-1.5",
    md: "h-10 px-4 text-sm gap-2",
    lg: "h-11 px-6 text-sm gap-2",
  } satisfies Record<ButtonSize, string>,
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      fullWidth,
      disabled,
      children,
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      disabled={disabled}
      className={cn(
        buttonStyles.base,
        buttonStyles.variant[variant],
        buttonStyles.size[size],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  ),
)
Button.displayName = "Button"

interface ButtonLinkProps extends Omit<LinkProps, "className"> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  className?: string
  children: React.ReactNode
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        buttonStyles.base,
        buttonStyles.variant[variant],
        buttonStyles.size[size],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  )
}

export default Button
