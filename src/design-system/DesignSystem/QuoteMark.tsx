import * as React from "react"
import { iconSizes, iconStroke, theme } from "./Tokens.tsx"

// Lucide Quote, rotated to open the quotation. Decorative beside quote text.
export function QuoteMark() {
    return (
        <svg
            aria-hidden="true"
            focusable="false"
            width={iconSizes.lg}
            height={iconSizes.lg}
            viewBox="0 0 24 24"
            fill="none"
            stroke={theme.colors.text.secondary}
            strokeWidth={iconStroke.default}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <g transform="rotate(180 12 12)">
                <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
            </g>
        </svg>
    )
}
