
import * as React from "react"
import { cn } from "@/lib/utils"
import { cva, type VariantProps } from "class-variance-authority"

const inputVariants = cva(
  "flex rounded-md border border-input bg-background ring-offset-background file:border-0 file:bg-transparent file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border-input",
        ghost: "border-transparent bg-transparent",
        filled: "border-transparent bg-muted/50",
        outline: "border-input",
      },
      inputSize: {
        default: "h-10 px-3 py-2 text-sm",
        sm: "h-8 rounded-md px-2 text-xs",
        lg: "h-11 rounded-md px-4 text-base",
        xl: "h-12 rounded-md px-5 py-3 text-lg",
      },
      state: {
        default: "",
        error: "border-destructive focus-visible:ring-destructive",
        success: "border-secondary focus-visible:ring-secondary",
      }
    },
    defaultVariants: {
      variant: "default",
      inputSize: "default",
      state: "default",
    },
  }
)

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
  Omit<VariantProps<typeof inputVariants>, 'inputSize'> {
  inputSize?: "default" | "sm" | "lg" | "xl"
  icon?: React.ReactNode
  iconPosition?: "left" | "right"
  containerClassName?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className, 
    type, 
    variant, 
    inputSize, 
    state,
    icon,
    iconPosition = "left",
    containerClassName,
    ...props 
  }, ref) => {
    const inputClasses = cn(inputVariants({ variant, inputSize, state, className }))
    
    if (icon) {
      return (
        <div className={cn("relative w-full", containerClassName)}>
          <input
            type={type}
            className={cn(
              inputClasses,
              iconPosition === "left" ? "pl-9" : "pr-9"
            )}
            ref={ref}
            {...props}
          />
          <div 
            className={cn(
              "absolute top-0 bottom-0 flex items-center justify-center pointer-events-none",
              iconPosition === "left" ? "left-3" : "right-3"
            )}
          >
            <div className="h-5 w-5 text-muted-foreground">{icon}</div>
          </div>
        </div>
      )
    }

    return (
      <input
        type={type}
        className={inputClasses}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input, inputVariants }
