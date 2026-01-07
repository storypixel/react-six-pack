interface TypeSpecimenProps {
    level: string
    size: number
    weight?: string
    className?: string
}

export function TypeSpecimen({ level, size, weight = "font-normal", className }: TypeSpecimenProps) {
    return (
        <div className="group flex flex-col gap-2 py-6 border-b border-border/40 last:border-0 hover:bg-muted/30 transition-colors px-4 -mx-4 rounded-lg">
            <div className="flex justify-between items-baseline text-xs text-muted-foreground uppercase tracking-wider font-medium">
                <span>{level}</span>
                <span className="font-mono opacity-50 group-hover:opacity-100 transition-opacity">{size.toFixed(2)}px</span>
            </div>
            <p
                style={{ fontSize: `${size}px` }}
                className={`${weight} leading-tight text-foreground tracking-tight ${className}`}
            >
                The quick brown fox jumps over the lazy dog.
            </p>
        </div>
    )
}
