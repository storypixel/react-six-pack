"use client"

import { useState } from "react"
import { DoseInput } from "@/components/dose-input"
import { RatioSlider } from "@/components/ratio-slider"
import { YieldDisplay } from "@/components/yield-display"
import { ShotTimer } from "@/components/shot-timer"

export default function Home() {
  const [dose, setDose] = useState(18)
  const [ratio, setRatio] = useState(2)

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 gap-10 max-w-sm mx-auto relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <header className="text-center space-y-2 relative z-10">
        <h1 className="text-2xl font-bold tracking-tighter text-foreground uppercase">BrewDial</h1>
        <p className="text-sm text-muted-foreground font-medium tracking-wide uppercase text-[10px]">Espresso Calculator</p>
      </header>

      <div className="w-full space-y-6 relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <DoseInput value={dose} onChange={setDose} />
        <RatioSlider value={ratio} onChange={setRatio} />
      </div>

      <div className="w-full relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
        <YieldDisplay dose={dose} ratio={ratio} />
      </div>

      <div className="border-t border-border/40 pt-8 w-full relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
        <ShotTimer />
      </div>
    </main>
  )
}
