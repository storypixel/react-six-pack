"use client"

import { useTimer } from "@/hooks/use-timer"
import { Button } from "@/components/ui/button"

export function ShotTimer() {
    const { seconds, isRunning, toggle, reset } = useTimer()

    return (
        <div className="flex flex-col items-center gap-6 p-6 w-full">
            <div className="relative">
                <button
                    onClick={toggle}
                    className="relative z-10 font-mono text-5xl tabular-nums cursor-pointer hover:text-primary transition-colors active:scale-95 duration-200"
                >
                    {seconds.toFixed(1)}s
                </button>
                {isRunning && (
                    <div className="absolute inset-0 bg-primary/10 blur-xl rounded-full animate-pulse" />
                )}
            </div>

            <div className="flex gap-4 w-full max-w-[200px]">
                <Button
                    variant={isRunning ? "destructive" : "default"}
                    onClick={toggle}
                    className="flex-1 font-mono tracking-wider"
                >
                    {isRunning ? "STOP" : "START"}
                </Button>
                <Button
                    variant="outline"
                    onClick={reset}
                    className="flex-1 font-mono tracking-wider border-border/50 hover:bg-muted"
                >
                    RESET
                </Button>
            </div>
        </div>
    )
}
