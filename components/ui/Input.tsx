import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  glass?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, glass = false, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-14 w-full border border-[rgba(255,255,255,0.15)] bg-transparent px-4 py-2 text-sm text-white ring-offset-background placeholder:text-[rgba(255,255,255,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300 tracking-wider",
          glass ? [
            "glass",
            "bg-[rgba(255,255,255,0.05)]",
            "focus:bg-[rgba(255,255,255,0.08)]",
            "focus:border-emerald-500/50",
            "focus:shadow-[0_0_30px_rgba(16,185,129,0.2),inset_0_0_20px_rgba(16,185,129,0.05)]"
          ] : [
            "bg-[#111114]",
            "focus-visible:ring-emerald-500/50"
          ],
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