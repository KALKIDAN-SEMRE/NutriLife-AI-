import { cn } from "@/lib/utils"

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export function InputField({ label, error, className, id, ...props }: InputFieldProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-")
  return (
    <label htmlFor={inputId} className="block">
      <span className="nutri-label">{label}</span>
      <input id={inputId} className={cn("nutri-input", className)} {...props} />
      {error && <p className="mt-1.5 text-xs text-error">{error}</p>}
    </label>
  )
}
