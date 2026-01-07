"use client"

import { useState } from "react"
import { BaseSizeSlider } from "@/components/controls/base-size-slider"
import { ScaleSelector } from "@/components/controls/scale-selector"
import { CopyCSSButton } from "@/components/actions/copy-css-button"
import { TypeSpecimen } from "@/components/preview/type-specimen"

export default function Home() {
  const [baseSize, setBaseSize] = useState(16)
  const [ratio, setRatio] = useState(1.250) // Major Third default

  const scales = [
    { level: "Display", step: 6, weight: "font-black" },
    { level: "H1", step: 5, weight: "font-extrabold" },
    { level: "H2", step: 4, weight: "font-bold" },
    { level: "H3", step: 3, weight: "font-bold" },
    { level: "H4", step: 2, weight: "font-semibold" },
    { level: "H5", step: 1, weight: "font-semibold" },
    { level: "Body", step: 0, weight: "font-normal" },
    { level: "Caption", step: -1, weight: "font-normal text-muted-foreground" },
  ]

  return (
    <main className="min-h-screen grid grid-cols-1 md:grid-cols-[300px_1fr] divide-y md:divide-y-0 md:divide-x divide-border">

      {/* Controls Sidebar */}
      <aside className="p-6 bg-card flex flex-col gap-8 md:h-screen md:sticky md:top-0 overflow-y-auto">
        <header>
          <h1 className="text-xl font-bold tracking-tight mb-1 text-primary">TypeScale</h1>
          <p className="text-xs text-muted-foreground">Modular typography visualizer.</p>
        </header>

        <div className="space-y-8 flex-1">
          <BaseSizeSlider value={baseSize} onChange={setBaseSize} />
          <ScaleSelector value={ratio} onChange={setRatio} />
        </div>

        <div className="py-4 border-t border-border">
          <CopyCSSButton baseSize={baseSize} ratio={ratio} />
        </div>
      </aside>

      {/* Preview Area */}
      <section className="p-8 md:p-12 lg:p-16 bg-background space-y-2 overflow-x-hidden">
        {scales.map((s) => (
          <TypeSpecimen
            key={s.level}
            level={s.level}
            weight={s.weight}
            size={baseSize * Math.pow(ratio, s.step)}
          />
        ))}
      </section>
    </main>
  )
}
