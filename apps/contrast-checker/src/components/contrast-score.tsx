import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { ContrastScore as ScoreType } from "@/lib/color-utils"
import { Check, X } from "lucide-react"

interface ContrastScoreProps {
    score: ScoreType
}

const getGradeColor = (pass: boolean) => pass ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/25 border-emerald-500/20" : "bg-destructive/15 text-destructive hover:bg-destructive/25 border-destructive/20"

const GradeBadge = ({ label, pass }: { label: string, pass: boolean }) => (
    <Badge variant="outline" className={`gap-1 pr-3 pl-2 py-1 ${getGradeColor(pass)} transition-colors`}>
        {pass ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
        {label}
    </Badge>
)

export function ContrastScore({ score }: ContrastScoreProps) {
    return (
        <div className="flex flex-col items-center justify-center py-10 gap-6">
            <div className="flex flex-col items-center">
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-2">Contrast Ratio</span>
                <div className="text-8xl font-black font-mono tracking-tighter tabular-nums flex items-end leading-none">
                    {score.ratio.toFixed(2)}
                    <span className="text-2xl text-muted-foreground font-medium mb-2 ml-2 opacity-50">:1</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                <div className="space-y-2 flex flex-col items-center">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">AA (Normal)</span>
                    <GradeBadge label={score.aaSmall ? "PASS" : "FAIL"} pass={score.aaSmall} />
                </div>
                <div className="space-y-2 flex flex-col items-center">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">AA (Large)</span>
                    <GradeBadge label={score.aaLarge ? "PASS" : "FAIL"} pass={score.aaLarge} />
                </div>
                <div className="space-y-2 flex flex-col items-center">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">AAA (Normal)</span>
                    <GradeBadge label={score.aaaSmall ? "PASS" : "FAIL"} pass={score.aaaSmall} />
                </div>
                <div className="space-y-2 flex flex-col items-center">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">AAA (Large)</span>
                    <GradeBadge label={score.aaaLarge ? "PASS" : "FAIL"} pass={score.aaaLarge} />
                </div>
            </div>
        </div>
    )
}
