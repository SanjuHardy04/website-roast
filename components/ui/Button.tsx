import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'danger' | 'glass' | 'glass-accent';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-none text-xs font-bold uppercase tracking-widest ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 relative overflow-hidden",
          {
            'bg-white text-black hover:bg-zinc-200 active:scale-[0.98]': variant === 'default',
            'border border-[rgba(255,255,255,0.15)] bg-transparent hover:bg-zinc-800 text-white active:scale-[0.98]': variant === 'outline',
            'hover:bg-zinc-800 hover:text-white text-zinc-300 active:scale-[0.98]': variant === 'ghost',
            'bg-emerald-500 text-black hover:bg-emerald-400 active:scale-[0.98]': variant === 'danger',
            'h-10 px-4 py-2': size === 'default',
            'h-9 px-3': size === 'sm',
            'h-14 px-8': size === 'lg',
            'h-10 w-10': size === 'icon',
          },
          variant === 'glass' && [
            "glass-button",
            "before:absolute before:top-[-50%] before:left-[-50%] before:w-[200%] before:h-[200%]",
            "before:bg-radial-gradient before:circle before:rgba(255,255,255,0.3) before:transparent",
            "hover:shadow-[0_8px_24px_rgba(0,0,0,0.4),0_0_40px_rgba(255,255,255,0.1),inset_0_1px_0_rgba(255,255,255,0.3)]",
            "hover:border-[rgba(255,255,255,0.3)]",
            "active:scale-[0.98]"
          ],
          variant === 'glass-accent' && [
            "glass-button",
            "bg-gradient-to-br from-emerald-500/20 to-emerald-500/5",
            "border-emerald-500/30",
            "text-emerald-400",
            "hover:border-emerald-400/50 hover:bg-gradient-to-br hover:from-emerald-500/30 hover:to-emerald-500/10",
            "hover:shadow-[0_8px_24px_rgba(16,185,129,0.3),0_0_60px_rgba(16,185,129,0.15)]"
          ],
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }