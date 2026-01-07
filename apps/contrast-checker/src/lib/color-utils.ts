import tinycolor from "tinycolor2"

export interface ContrastScore {
    ratio: number
    aaSmall: boolean
    aaLarge: boolean
    aaaSmall: boolean
    aaaLarge: boolean
}

export const getContrastScore = (fg: string, bg: string): ContrastScore => {
    const ratio = tinycolor.readability(fg, bg)
    return {
        ratio,
        aaSmall: ratio >= 4.5,
        aaLarge: ratio >= 3,
        aaaSmall: ratio >= 7,
        aaaLarge: ratio >= 4.5,
    }
}

export const randomColor = () => tinycolor.random().toHexString()

export const isValidHex = (hex: string) => tinycolor(hex).isValid()

export const ensureAccessible = (bg: string): string => {
    // Simple generator: try random colors until one passes AA (4.5)
    let fg = randomColor()
    let attempts = 0
    while (tinycolor.readability(fg, bg) < 4.5 && attempts < 50) {
        fg = randomColor()
        attempts++
    }
    // Fallback to black or white if random fails
    if (tinycolor.readability(fg, bg) < 4.5) {
        return tinycolor(bg).isLight() ? "#000000" : "#ffffff"
    }
    return fg
}
