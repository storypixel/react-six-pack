"use client"

import { useState, useMemo } from "react"
import { ColorInput } from "@/components/color-input"
import { ContrastPreview } from "@/components/contrast-preview"
import { ContrastScore } from "@/components/contrast-score"
import { getContrastScore, randomColor, ensureAccessible } from "@/lib/color-utils"
import { Button } from "@/components/ui/button"
import { ArrowRightLeft } from "lucide-react"

export default function Home() {
  const [fg, setFg] = useState("#FFFFFF")
  const [bg, setBg] = useState("#6D28D9") // Electric Violet

  const score = useMemo(() => getContrastScore(fg, bg), [fg, bg])

  const handleSwap = () => {
    setFg(bg)
    setBg(fg)
  }

  const randomize = () => {
    const newBg = randomColor()
    const newFg = ensureAccessible(newBg)
    setBg(newBg)
    setFg(newFg)
  }

  return (
    <main className="min-h-screen bg-background text-foreground p-6 md:p-12 flex flex-col items-center gap-12 max-w-7xl mx-auto">
      <header className="text-center space-y-2">
        <h1 className="text-3xl font-black tracking-tighter uppercase text-primary">PalettePop</h1>
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Contrast Checker</p>
      </header>

      <div className="w-full grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8 items-start">

        {/* Controls Column */}
        <div className="flex flex-col gap-8 w-full max-w-md mx-auto lg:max-w-none">
          <div className="bg-card rounded-2xl p-6 border border-border shadow-sm space-y-6">
            <ColorInput
              id="fg-color"
              label="Foreground"
              value={fg}
              onChange={setFg}
              onRandomize={() => setFg(randomColor())}
            />

            <div className="relative flex justify-center -my-3 z-10">
              <Button
                size="icon"
                variant="outline"
                className="rounded-full h-10 w-10 bg-background hover:bg-muted shadow-sm"
                onClick={handleSwap}
              >
                <ArrowRightLeft className="w-4 h-4" />
              </Button>
            </div>

            <ColorInput
              id="bg-color"
              label="Background"
              value={bg}
              onChange={setBg}
              onRandomize={() => setBg(randomColor())}
            />

            <Button
              className="w-full mt-4 font-bold tracking-wider uppercase h-12"
              size="lg"
              onClick={randomize}
            >
              Randomize Pair
            </Button>
          </div>

          <ContrastScore score={score} />
        </div>

        {/* Preview Column */}
        <div className="w-full h-full min-h-[500px] lg:min-h-[auto]">
          <ContrastPreview fg={fg} bg={bg} />
        </div>
      </div>
    </main>
  )
}
