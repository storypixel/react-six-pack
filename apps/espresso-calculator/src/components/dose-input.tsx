"use client"

import { Input } from "@/components/ui/input"

interface DoseInputProps {
    value: number
    onChange: (value: number) => void
}

export function DoseInput({ value, onChange }: DoseInputProps) {
    return (
        <div className="flex flex-col gap-3">
            <label className="text-sm font-medium tracking-wide text-muted-foreground uppercase text-xs">Dose (g)</label>
            <Input
                type="number"
                min={10}
                max={25}
                step={0.1}
                value={value}
                onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
                className="font-mono text-3xl h-16 text-center bg-card border-none ring-1 ring-border focus-visible:ring-primary/50 transition-all rounded-xl"
            />
        </div>
    )
}
