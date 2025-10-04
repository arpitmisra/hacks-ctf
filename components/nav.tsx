"use client"

import Link from "next/link"
import { useState } from "react"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="w-full border-b border-border/40">
      <div className="section flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className={cn("display text-xl tracking-widest")}>{"HACKATHON.CTF"}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold uppercase">
          <Link href="#speakers">Speakers</Link>
          <Link href="#schedule">Schedule</Link>
          <Link href="#sponsors">Sponsors</Link>
          <Link href="#prizes">Prizes</Link>
        </nav>

        <div className="hidden md:block">
          <Link href="#register" className="btn btn-pink">
            Register Today
          </Link>
        </div>

        <button
          className="md:hidden btn btn-pink"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          Menu
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="section md:hidden pb-4">
          <div className="flex flex-col gap-3 uppercase font-semibold">
            <Link href="#speakers" onClick={() => setOpen(false)}>
              Speakers
            </Link>
            <Link href="#schedule" onClick={() => setOpen(false)}>
              Schedule
            </Link>
            <Link href="#sponsors" onClick={() => setOpen(false)}>
              Sponsors
            </Link>
            <Link href="#prizes" onClick={() => setOpen(false)}>
              Prizes
            </Link>
            <Link href="#register" onClick={() => setOpen(false)} className="btn btn-pink mt-2">
              Register Today
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
