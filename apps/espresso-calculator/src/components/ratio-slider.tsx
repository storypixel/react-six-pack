"use client"

import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

interface RatioSliderProps {
    value: number
    onChange: (value: number) => void
}

export function RatioSlider({ value, onChange }: RatioSliderProps) {
    return (
        <div className="flex flex-col gap-6 p-6 bg-card rounded-xl border border-border/50">
            <div className="flex justify-between items-end">
                <label className="text-sm font-medium tracking-wide text-muted-foreground uppercase text-xs">Brew Ratio</label>
                <div className="flex items-baseline gap-1">
                    <span className="text-sm text-muted-foreground">1:</span>
                    <span className="font-mono text-2xl font-semibold text-foreground">{value.toFixed(1)}</span>
                </div>
            </div>

            <Slider
                value={[value]}
                onValueChange={([v]) => onChange(v)}
                min={1.5}
                max={3}
                step={0.1}
                className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/20 [&_[role=slider]]:h-6 [&_[role=slider]]:w-6 hover:[&_[role=slider]]:h-7 hover:[&_[role=slider]]:w-7 transition-all"
            />

            <div className="flex justify-between text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                <span>Ristretto (1:1.5)</span>
                <span>Normale (1:2)</span>
                <span>Lungo (1:3)</span>
            </div>
        </div>
    )
}
