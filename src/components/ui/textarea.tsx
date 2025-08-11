
import * as React from "react"
import { cn } from "@/lib/utils"
import { cva, type VariantProps } from "class-variance-authority"

const textareaVariants = cva(
  "flex w-full rounded-md border border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border-input",
        ghost: "border-transparent bg-transparent",
        filled: "border-transparent bg-muted/50",
        outline: "border-input",
      },
      textareaSize: {
        default: "min-h-[80px] px-3 py-2 text-sm",
        sm: "min-h-[60px] rounded-md px-2 py-1 text-xs",
        lg: "min-h-[100px] rounded-md px-4 py-3 text-base",
        xl: "min-h-[120px] rounded-md px-5 py-4 text-lg",
      },
      state: {
        default: "",
        error: "border-destructive focus-visible:ring-destructive",
        success: "border-secondary focus-visible:ring-secondary",
      }
    },
    defaultVariants: {
      variant: "default",
      textareaSize: "default",
      state: "default",
    },
  }
)

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    Omit<VariantProps<typeof textareaVariants>, 'textareaSize'> {
  textareaSize?: "default" | "sm" | "lg" | "xl"
  containerClassName?: string
  resizable?: boolean
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ 
    className, 
    variant, 
    textareaSize,
    state, 
    containerClassName,
    resizable = true,
    ...props 
  }, ref) => {
    return (
      <div className={cn("relative w-full", containerClassName)}>
        <textarea
          className={cn(
            textareaVariants({ variant, textareaSize, state }),
            !resizable && "resize-none",
            className
          )}
          ref={ref}
          {...props}
        />
      </div>
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea, textareaVariants }
