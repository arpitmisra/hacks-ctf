import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function SectionTitle({
  kicker,
  children,
  className,
}: {
  kicker?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("section mb-8 md:mb-12", className)}>
      {kicker ? <div className="display text-2xl text-[color:var(--brand-green)]">{kicker}</div> : null}
      <h2 className="display text-5xl md:text-6xl outline-white leading-none"> {children} </h2>
    </div>
  )
}
