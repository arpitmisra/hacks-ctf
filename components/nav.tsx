"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { useScrollDirection } from "@/hooks/use-scroll-direction"

export function Nav() {
  const isVisible = useScrollDirection()
  
  return (
    <header className={cn(
      "w-full border-b border-border/40 fixed top-0 left-0 right-0 z-50 bg-[#19002b]/95 backdrop-blur-sm transition-transform duration-300",
      !isVisible && "transform -translate-y-full"
    )}>
      <div className="flex items-center justify-between py-5 px-4">
        <Link href="/" className="flex items-center pl-2">
          <span className={cn("display text-xl tracking-widest")}>{"LNMHacks.CTF"}</span>
        </Link>

        <nav className="absolute left-1/2 transform -translate-x-1/2 flex items-center space-x-16 text-sm font-semibold uppercase tracking-widest">
          <Link href="#speakers" className="hover:text-[#c6ff27] transition-colors">Speakers</Link>
          <Link href="#schedule" className="hover:text-[#c6ff27] transition-colors">Schedule</Link>
          <Link href="#sponsors" className="hover:text-[#c6ff27] transition-colors">Sponsors</Link>
          <Link href="#prizes" className="hover:text-[#c6ff27] transition-colors">Prizes</Link>
        </nav>

        <div>
          <Link href="#register" className="btn btn-pink px-8">
            Register Today
          </Link>
        </div>
      </div>
    </header>
  )
}
