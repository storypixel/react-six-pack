"use client"

import { Button } from "@/components/ui/button"
import { Copy } from "lucide-react"
import { toast } from "sonner"

interface CopyCSSButtonProps {
    baseSize: number
    ratio: number
}

export function CopyCSSButton({ baseSize, ratio }: CopyCSSButtonProps) {
    const steps = [-2, -1, 0, 1, 2, 3, 4, 5]

    const generateCSS = () => {
        const lines = [
            ":root {",
            `  /* Base: ${baseSize}px, Ratio: ${ratio} */`
        ]

        steps.forEach(step => {
            const size = baseSize * Math.pow(ratio, step)
            lines.push(`  --step-${step}: ${size.toFixed(2)}px;`)
        })

        lines.push("}")
        return lines.join("\n")
    }

    const handleCopy = () => {
        const css = generateCSS()
        navigator.clipboard.writeText(css)
        toast.success("CSS variables copied to clipboard")
    }

    return (
        <Button
            onClick={handleCopy}
            className="w-full gap-2 font-mono text-sm tracking-wide bg-primary text-primary-foreground hover:bg-primary/90"
        >
            <Copy className="w-4 h-4" />
            COPY CSS
        </Button>
    )
}
