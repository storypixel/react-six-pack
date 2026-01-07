"use client"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { RATIOS } from "@/lib/scales"

interface ScaleSelectorProps {
    value: number
    onChange: (value: number) => void
}

export function ScaleSelector({ value, onChange }: ScaleSelectorProps) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2 block">Scale Ratio</label>
            <Select
                value={value.toString()}
                onValueChange={(v) => onChange(parseFloat(v))}
            >
                <SelectTrigger className="w-full bg-card border-border/50 h-10 font-medium">
                    <SelectValue placeholder="Select a ratio" />
                </SelectTrigger>
                <SelectContent>
                    {RATIOS.map((ratio) => (
                        <SelectItem key={ratio.name} value={ratio.value.toString()}>
                            <div className="flex justify-between items-center w-[200px]">
                                <span>{ratio.name}</span>
                                <span className="font-mono text-xs text-muted-foreground opacity-50">{ratio.value}</span>
                            </div>
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}
