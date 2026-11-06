import * as React from "react"
import { theme, tone as pageTone } from "../../DesignSystem/Tokens.tsx"

// A short, non interactive label: a tag, a status, or a caption over media.
// Native <span>. The label text always carries the meaning; the color only
// supports it, so a status is never color alone.
//
// Tones (text on fill):
//   neutral  text.primary on background.subtle
//   brand    text.onTint on brand.primary[100]
//   accent   tone.accent on tone.accentSoft: sage by default, purple only
//            on personal pages (PageTone)
//   error    semantic.error.strong on semantic.error.soft (4.59:1, a small
//            margin over 4.5:1)
//   onMedia  text.secondary on colors.overlay.badge, over photos and video
// info, success and warning are deferred: no text token reaches 4.5:1 on
// their soft fills (docs/deferred-atoms.json).
//
// Sizes reuse Chip's table: sm bodyXS with spacing[1] and spacing[2]
// padding, md bodyS with spacing[1] and spacing[3]. Radius radius.pill.

export type BadgeTone = "neutral" | "brand" | "accent" | "error" | "onMedia"

const TONES: Record<BadgeTone, { fill: string; text: string }> = {
    neutral: { fill: theme.colors.background.subtle, text: theme.colors.text.primary },
    brand: { fill: theme.colors.brand.primary[100], text: theme.colors.text.onTint },
    accent: { fill: pageTone.accentSoft, text: pageTone.accent },
    error: { fill: theme.colors.semantic.error.soft, text: theme.colors.semantic.error.strong },
    onMedia: { fill: theme.colors.overlay.badge, text: theme.colors.text.secondary },
}

const SIZES = {
    sm: { type: theme.typography.bodyXS, padY: theme.spacing[1], padX: theme.spacing[2] },
    md: { type: theme.typography.bodyS, padY: theme.spacing[1], padX: theme.spacing[3] },
} as const

/**
 * Badge: a short label that describes something, never an action.
 *
 * Do: one to three words that say the status or category: "Featured",
 * "Case study", "Blocked".
 * Don't: make it clickable; use Chip for tags that link and Button for actions.
 * Don't: rely on the tone to say the status; the words must.
 */
export interface BadgeProps {
    /** The label. Required; it carries the meaning. */
    children: React.ReactNode
    /** "neutral" (default), "brand", "accent", "error" or "onMedia". */
    tone?: BadgeTone
    /** "sm" (default) or "md", from Chip's size table. */
    size?: "sm" | "md"
}

export function Badge(props: BadgeProps) {
    const { children, tone = "neutral", size = "sm" } = props
    const t = TONES[tone]
    const z = SIZES[size]
    return (
        <span
            className="ds-badge"
            data-tone={tone}
            data-size={size}
            style={{
                display: "inline-flex",
                alignItems: "center",
                boxSizing: "border-box",
                margin: 0,
                padding: `${z.padY} ${z.padX}`,
                borderRadius: theme.radius.pill,
                backgroundColor: t.fill,
                color: t.text,
                fontFamily: theme.fonts.body,
                fontSize: z.type.size,
                fontWeight: z.type.weight,
                lineHeight: z.type.line,
                whiteSpace: "nowrap",
            }}
        >
            {children}
        </span>
    )
}
