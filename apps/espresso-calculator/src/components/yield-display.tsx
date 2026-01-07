interface YieldDisplayProps {
    dose: number
    ratio: number
}

export function YieldDisplay({ dose, ratio }: YieldDisplayProps) {
    const yield_ = dose * ratio

    return (
        <div className="flex flex-col items-center justify-center gap-1 py-10 relative">
            <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full opacity-50" />
            <span className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase relative z-10">
                Target Yield
            </span>
            <div className="relative z-10 flex items-baseline gap-2">
                <span className="font-mono text-7xl font-bold tracking-tighter text-primary animate-in fade-in zoom-in-95 duration-500">
                    {yield_.toFixed(1)}
                </span>
                <span className="text-xl text-muted-foreground font-light">g</span>
            </div>
        </div>
    )
}
