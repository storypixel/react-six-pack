"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { isValidHex } from "@/lib/color-utils"
import { RefreshCcw } from "lucide-react"

interface ColorInputProps {
    id: string
    label: string
    value: string
    onChange: (value: string) => void
    onRandomize?: () => void
}

export function ColorInput({ id, label, value, onChange, onRandomize }: ColorInputProps) {
    const valid = isValidHex(value)

    return (
        <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
                <Label htmlFor={id} className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    {label}
                </Label>
                {onRandomize && (
                    <button
                        onClick={onRandomize}
                        className="text-xs text-primary hover:text-primary/80 transition-colors uppercase font-bold tracking-wider flex items-center gap-1"
                    >
                        <RefreshCcw className="w-3 h-3" /> Random
                    </button>
                )}
            </div>
            <div className="relative flex items-center gap-2">
                <div
                    className="w-10 h-10 rounded-md border border-border shrink-0 shadow-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer relative overflow-hidden"
                    style={{ backgroundColor: valid ? value : 'transparent' }}
                >
                    <input
                        type="color"
                        value={valid ? value : "#000000"}
                        onChange={(e) => onChange(e.target.value)}
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                </div>
                <Input
                    id={id}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={`font-mono uppercase tracking-widest ${!valid ? "border-destructive focus-visible:ring-destructive" : ""}`}
                    maxLength={7}
                />
            </div>
        </div>
    )
}
