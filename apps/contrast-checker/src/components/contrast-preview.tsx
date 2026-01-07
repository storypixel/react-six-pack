interface ContrastPreviewProps {
    fg: string
    bg: string
}

export function ContrastPreview({ fg, bg }: ContrastPreviewProps) {
    return (
        <div
            className="w-full h-full min-h-[300px] rounded-2xl flex flex-col items-center justify-center p-8 gap-8 transition-colors duration-300 border border-border"
            style={{ backgroundColor: bg, color: fg }}
        >
            <div className="text-center space-y-2">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                    Large Text
                </h2>
                <p className="text-sm font-medium opacity-80 uppercase tracking-widest">
                    Bold 18pt+ or Regular 24pt+
                </p>
            </div>

            <div className="w-full h-px opacity-20 bg-current my-4" />

            <div className="text-center space-y-4 max-w-md">
                <p className="text-lg leading-relaxed font-normal">
                    The quick brown fox jumps over the lazy dog. This is an example of normal body text content for measuring readability.
                </p>
                <p className="text-xs opacity-70 font-mono">
                    Normal Text (approx 16px)
                </p>
            </div>
        </div>
    )
}
