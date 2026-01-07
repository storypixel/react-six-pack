"use client"

import { Slider } from "@/components/ui/slider"

interface BaseSizeSliderProps {
    value: number
    onChange: (value: number) => void
}

export function BaseSizeSlider({ value, onChange }: BaseSizeSliderProps) {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-between items-end">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">Base Size</label>
                <span className="font-mono text-xl font-medium">{value}px</span>
            </div>
            <Slider
                value={[value]}
                onValueChange={([v]) => onChange(v)}
                min={12}
                max={32}
                step={1}
                className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary/20 hover:[&_[role=slider]]:scale-110 transition-all"
            />
        </div>
    )
}
