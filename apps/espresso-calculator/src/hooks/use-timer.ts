"use client"

import { useState, useRef, useCallback } from "react"

export function useTimer() {
    const [milliseconds, setMilliseconds] = useState(0)
    const [isRunning, setIsRunning] = useState(false)
    const intervalRef = useRef<NodeJS.Timeout | null>(null)

    const start = useCallback(() => {
        if (intervalRef.current) return
        setIsRunning(true)
        intervalRef.current = setInterval(() => {
            setMilliseconds((ms) => ms + 100)
        }, 100)
    }, [])

    const stop = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
        }
        setIsRunning(false)
    }, [])

    const reset = useCallback(() => {
        stop()
        setMilliseconds(0)
    }, [stop])

    const toggle = useCallback(() => {
        isRunning ? stop() : start()
    }, [isRunning, start, stop])

    return {
        seconds: milliseconds / 1000,
        isRunning,
        toggle,
        reset,
    }
}
