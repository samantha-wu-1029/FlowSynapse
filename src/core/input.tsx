import * as React from "react "

import { cn } from "@/lib/utils"

// Figma Input — light, white bg, subtle purple-tinted border
// Focus: purple border + very subtle purple glow
// Matches figma.com light design

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-9 rounded-md w-full bg-background px-3 py-2 text-sm text-foreground",
          "border border-border",
          "placeholder:text-muted-foreground",
          "hover:border-primary/40",
          "transition-[border-color,box-shadow] duration-200",
          "focus-visible:outline-none focus-visible:border-primary/60",
          "file:border-0 file:bg-transparent file:text-sm file:font-medium",
          "disabled:cursor-not-allowed  disabled:opacity-50",
          "focus-visible:shadow-[0_0_0_3px_color-mix(in_oklch,var(--primary)_15%,transparent)]",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
