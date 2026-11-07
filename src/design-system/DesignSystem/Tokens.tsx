// =========================================================================
// DESIGN TOKENS
//
// The one file every code component imports for design values:
//   import { theme } from "../../DesignSystem/Tokens.tsx"
// (the relative path depends on where the importing file lives).
//
// Two layers:
//   1. Primitives: color, spacing, radius, elevation. Generated from
//      tokens/primitives.tokens.json (W3C DTCG format) into
//      TokenPrimitives.ts. Never edit those values here. Edit the JSON in
//      the repo and run npm run tokens:build.
//   2. Everything else in this file is hand written: typography, motion,
//      sizes, borders, tone variables, derived colors and helpers.
//
// Single theme. There are no dark mode branches.
//
// Tone variables. The purple brand accent belongs to personal project pages
// only. Main pages use sage. Components that need an accent or a focus color
// read `tone.*`, a CSS variable with a sage fallback. The PageTone component
// sets those variables to purple on personal pages, so no component needs
// to know which page it is on. Tone values are CSS strings, so never pass
// them to the contrast helpers below.
// =========================================================================

import { primitives as p } from "./TokenPrimitives.ts"

// -------------------------------------------------------------------------
// Color helpers. Function declarations, so they are hoisted and safe to use
// while `theme` is being built.
// -------------------------------------------------------------------------

// Accepts #RGB, #RRGGBB, and rgb() or rgba() strings. Anything else (named
// colors, hsl(), "transparent", var()) returns null so callers can skip the
// pair instead of scoring it wrong.
export function parseColorToRgb(
    input: string
): { r: number; g: number; b: number } | null {
    const value = input.trim()

    const rgbFnMatch = value.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i)
    if (rgbFnMatch) {
        return {
            r: parseInt(rgbFnMatch[1], 10),
            g: parseInt(rgbFnMatch[2], 10),
            b: parseInt(rgbFnMatch[3], 10),
        }
    }

    const hex = value.replace("#", "")
    if (/^[0-9a-f]{3}$/i.test(hex)) {
        const r = hex[0] + hex[0]
        const g = hex[1] + hex[1]
        const b = hex[2] + hex[2]
        return {
            r: parseInt(r, 16),
            g: parseInt(g, 16),
            b: parseInt(b, 16),
        }
    }
    if (/^[0-9a-f]{6}$/i.test(hex)) {
        const bigint = parseInt(hex, 16)
        return {
            r: (bigint >> 16) & 255,
            g: (bigint >> 8) & 255,
            b: bigint & 255,
        }
    }

    return null
}

export function hexToRgb(hex: string) {
    return parseColorToRgb(hex) ?? { r: 0, g: 0, b: 0 }
}

// "rgba(255, 255, 255, 0.9)". Spaced form, used by every derived color.
function withAlpha(hex: string, alpha: number) {
    const { r, g, b } = hexToRgb(hex)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

// "rgba(127,155,128,0.14)". Compact form, used inside gradient strings.
function withAlphaCompact(hex: string, alpha: number) {
    const { r, g, b } = hexToRgb(hex)
    return `rgba(${r},${g},${b},${alpha})`
}

function rgbTriplet(hex: string) {
    const { r, g, b } = hexToRgb(hex)
    return `${r}, ${g}, ${b}`
}

// -------------------------------------------------------------------------
// Tone variables
//
// Sage is the default everywhere. Personal pages switch to purple through
// PageTone. Sage accent is primary[700], not [600]: [600] on primary[100]
// is 4.28:1 and fails AA for the pill text that uses tone.accent.
//
// accentSubtleRgb is a channel triplet for rgba(var(...), alpha) use.
// -------------------------------------------------------------------------

const TONE_VALUES = {
    sage: {
        focus: p.color.focus.default,
        accent: p.color.brand.primary[700],
        accentSoft: p.color.brand.primary[100],
        accentSubtle: p.color.brand.primary[100],
        accentSubtleRgb: rgbTriplet(p.color.brand.primary[100]),
    },
    personal: {
        focus: p.color.focus.personal,
        accent: p.color.brand.accent.default,
        accentSoft: p.color.brand.accent.soft,
        accentSubtle: p.color.brand.accent.subtle,
        accentSubtleRgb: rgbTriplet(p.color.brand.accent.subtle),
    },
} as const

export type ToneName = keyof typeof TONE_VALUES
type ToneRole = keyof (typeof TONE_VALUES)["sage"]

export const toneVarNames: Record<ToneRole, string> = {
    focus: "--tone-focus",
    accent: "--tone-accent",
    accentSoft: "--tone-accent-soft",
    accentSubtle: "--tone-accent-subtle",
    accentSubtleRgb: "--tone-accent-subtle-rgb",
}

// The raw values for each tone. For PageTone and the gallery, not for
// component styling. Components use `tone` below.
export const tones = TONE_VALUES

// What components use: a CSS variable that falls back to sage, so a
// component works on any page with no setup.
export const tone = Object.fromEntries(
    (Object.keys(toneVarNames) as ToneRole[]).map((role) => [
        role,
        `var(${toneVarNames[role]}, ${TONE_VALUES.sage[role]})`,
    ])
) as Record<ToneRole, string>

// CSS declarations for one tone, as { "--tone-focus": "#6A4C7A", ... }.
export function toneDeclarations(name: ToneName): Record<string, string> {
    return Object.fromEntries(
        (Object.keys(toneVarNames) as ToneRole[]).map((role) => [
            toneVarNames[role],
            TONE_VALUES[name][role],
        ])
    )
}

// The same declarations as one CSS string, for a <style> block.
export function toneCSS(name: ToneName): string {
    return Object.entries(toneDeclarations(name))
        .map(([k, v]) => `${k}: ${v};`)
        .join(" ")
}

// The one eyebrow letter spacing; letterSpacing.eyebrow and its deprecated
// alias eyebrowWide both read it.
const EYEBROW_SPACING = "0.08em"

const BORDER_WIDTH = {
    hairline: "1px",
    strong: "2px",
} as const

// -------------------------------------------------------------------------
// Theme
// -------------------------------------------------------------------------

export const theme = {
    fonts: {
        display:
            '"Inter Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        body: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        mono: 'SFMono-Regular, Consolas, "Liberation Mono", Menlo, Courier, monospace',
    },
    typography: {
        h1: {
            size: "clamp(34px, 6cqw, 64px)",
            weight: 300,
            line: 1.2,
            font: "display",
        },
        h2: {
            size: "clamp(24px, 4cqw, 32px)",
            weight: 300,
            line: 1.4,
            font: "display",
        },
        h3: {
            size: "clamp(20px, 3cqw, 24px)",
            weight: 300,
            line: 1.4,
            font: "display",
        },
        h4: {
            size: "clamp(16px, 2.5cqw, 18px)",
            weight: 300,
            line: 1.4,
            font: "display",
        },
        subheading: { size: "18px", weight: 400, line: 1.4, font: "body" },
        sub: { size: "16px", weight: 400, line: 1.4, font: "body" },
        bodyS: { size: "14px", weight: 400, line: 1.4, font: "body" },
        bodyXS: { size: "12px", weight: 400, line: 1.4, font: "body" },
        // Case study pill text. Not for form labels: those use bodyS.
        label: { size: "14px", weight: 300, line: 1.4, font: "display" },
        // Section intro label above a heading, paired with
        // letterSpacing.eyebrow and a short rule. Not a pill.
        eyebrow: { size: "13px", weight: 600, line: 1.4, font: "body" },
        stat: { size: "40px", weight: 300, line: 1.1, font: "display" },
        // Interactive control label (buttons).
        button: { size: "18px", weight: 300, line: 1.4, font: "display" },
        // Small meta text: timestamps, notes under a label.
        caption: { size: "11px", weight: 400, line: 1.4, font: "body" },
        // Bold uppercase micro label in the mono face, one step below
        // eyebrow. Pair with letterSpacing.overline.
        overline: { size: "11px", weight: 600, line: 1.4, font: "mono" },
        // Mono equivalent of eyebrow, for labeling token and spec rows.
        monoLabel: { size: "13px", weight: 600, line: 1.4, font: "mono" },
        // Mono equivalent of bodyXS, for values next to monoLabel.
        monoValue: { size: "12px", weight: 400, line: 1.4, font: "mono" },
        // Bold title for small documentation cards.
        cardTitle: { size: "14px", weight: 600, line: 1.4, font: "body" },
        // One weight step above sub and subheading, same size and rhythm.
        emphasis: { size: "16px", weight: 500, line: 1.4, font: "body" },
        emphasisLarge: { size: "18px", weight: 500, line: 1.4, font: "body" },
        // Avatar initials inside size.avatar (48px).
        initials: { size: "16px", weight: 600, line: 1.4, font: "display" },
    },
    // One eyebrow spacing (decision 2026-11-07): 0.08em for every eyebrow,
    // with or without a rule. eyebrowWide is a deprecated alias of eyebrow,
    // kept only because the Eyebrow atom reads it; remove it when
    // components read the letter spacing tokens. overline matches the live
    // uppercase labels at overline size (0.06em).
    letterSpacing: {
        eyebrow: EYEBROW_SPACING,
        eyebrowWide: EYEBROW_SPACING,
        overline: "0.06em",
    },
    spacing: p.spacing,
    radius: p.radius,
    elevation: {
        card: p.elevation.card,
        modal: p.elevation.modal,
        // Colored glow for an emphasized surface on a dark background,
        // where card and modal shadows disappear. From brand.primary[500].
        glow: `0 0 16px ${withAlpha(p.color.brand.primary[500], 0.35)}, 0 0 2px ${withAlpha(p.color.brand.primary[500], 0.5)}`,
    },
    transitions: {
        smooth: "all 0.16s cubic-bezier(0.2, 0.8, 0.2, 1)",
    },
    colors: {
        brand: p.color.brand,
        // Light editorial tones for card surfaces. Named, not numbered,
        // because they have no order.
        surfaces: p.color.surfaces,
        // primary and secondary were swapped in 2026-08: primary (#4B4B4B)
        // is now lighter than secondary (#1A1A1A). muted stays the lightest
        // readable tier. Hover states must not move from secondary to
        // primary, because that gets lighter.
        text: p.color.text,
        background: p.color.background,
        // Translucent white for UI over photos and video. control is the
        // resting fill of carousel buttons and the BeforeAfterSlider handle.
        // badge is the fill of pills over media, near opaque so image detail
        // does not show through.
        overlay: {
            control: withAlpha(p.color.media.white, 0.9),
            badge: withAlpha(p.color.media.white, 0.97),
        },
        border: {
            default: p.color.border.default,
            strong: p.color.border.strong,
            // Follows the page tone: sage on main pages, purple on personal.
            focus: tone.focus,
            // Hairline around overlay.badge pills.
            onMedia: withAlpha(p.color.media.white, 0.5),
            // Resting border of form controls. 4.64:1 on background.default.
            control: p.color.border.control,
        },
        semantic: p.color.semantic,
        // Decorative macOS title bar dots. Never semantic colors.
        windowControls: p.color.windowControls,
        // Spinner track. trackOnFill sits on a filled control (from
        // text.onDark at 0.35). trackOnSurface sits on a light surface, such
        // as a secondary Button (brand.primary[200]). Decorative: the arc
        // carries the meaning.
        spinner: {
            trackOnFill: withAlpha(p.color.text.onDark, 0.35),
            trackOnSurface: p.color.brand.primary[200],
        },
    },

    // Keyboard focus. WCAG 2.2 2.4.7 Focus Visible (AA): a keyboard focus
    // indicator is visible. 1.4.11 Non-text Contrast (AA): visual
    // information needed to identify components and states has at least
    // 3:1 against adjacent colors; our focus rings meet 3:1 under that rule.
    // For size and shape, 2.4.13 Focus Appearance (AAA) is the reference:
    // at least the area of a 2 CSS pixel thick perimeter. A 2px ring with a
    // 2px offset meets it and never touches the control's own border.
    //
    // focusRing follows the page tone. Sage primary[700] is 5.7:1 on
    // background.default, 5.39:1 on background.subtle, 4.76:1 on
    // surfaces.light.sage.
    //
    // focusRingOnDark is for dark surfaces such as background.inverseBrand
    // (the footer), where the sage ring is only 1.93:1. White gives 11.44:1.
    //
    // focusOffsetInset draws the ring inside a filled control over photos
    // and video. Outside, the ring would land on the image and could drop
    // under 3:1. Inside, it sits on the colors.overlay.control fill (5.7:1
    // over black media, 7.17:1 over white). 4px inward clears the 1px
    // border with a 1px gap.
    outline: {
        focusRing: `${BORDER_WIDTH.strong} solid ${tone.focus}`,
        focusRingOnDark: `${BORDER_WIDTH.strong} solid ${p.color.text.onDark}`,
        focusOffset: "2px",
        focusOffsetInset: "-4px",
    },

    // Outer constraints around a block of content. spacing is for gaps
    // between elements; this is for the frame around them.
    layout: {
        maxWidth: {
            text: "680px", // Comfortable line length for long form case studies
            content: "1080px", // Standard grids and project cards
            wide: "1280px", // Large visual showcases
        },
        gutter: {
            mobile: "16px",
            tablet: "32px",
            desktop: "64px",
        },
    },

    // Stacking order, so overlapping surfaces never fight over ad hoc values.
    zIndex: {
        deep: -1,
        base: 0,
        sticky: 100,
        header: 200,
        overlay: 300,
        modal: 400,
        tooltip: 500,
    },

    effects: {
        backdropBlur: {
            sm: "blur(4px)",
            md: "blur(8px)",
            lg: "blur(16px)",
        },
        // For elements with no color based state token: images, icons,
        // shapes, illustrations. Never combine with a color based state
        // token on the same element (text.disabled, action.disabled,
        // action.primaryHover, action.primaryPressed). Those already encode
        // the state, so adding opacity would dim it twice.
        opacity: {
            disabled: 0.4,
            subtle: 0.7,
            // Between subtle and hover, for a gentler dim.
            muted: 0.8,
            hover: 0.85,
            // For ambient background glows. The steps above are tuned for
            // foreground state changes and read too strong there.
            ambient: 0.12,
        },
        scale: {
            // Selected or active emphasis, small enough not to read as zoom.
            active: 1.03,
            // Pressed buttons.
            pressed: 0.97,
        },
    },

    // Durations and easings. easing.gentle is the same curve as
    // transitions.smooth, which stays for existing components.
    //
    // Nothing here guards prefers-reduced-motion. Every component that
    // animates owns its reduced motion handling.
    motion: {
        duration: {
            fast: "100ms",
            normal: "200ms",
            slow: "350ms",
            deliberate: "500ms",
            // One full turn of a looping animation, such as the spinner.
            loop: "700ms",
            // State changes on controls (hover, press). The duration inside
            // transitions.smooth; use it through transitionOf.
            smooth: "160ms",
        },
        easing: {
            easeIn: "cubic-bezier(0.4, 0, 1, 1)",
            easeOut: "cubic-bezier(0, 0, 0.2, 1)",
            easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
            springish: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
            gentle: "cubic-bezier(0.2, 0.8, 0.2, 1)",
        },
    },

    // Fixed element sizes. Spacing is for gaps, never for sizes.
    size: {
        // Minimum tap height for buttons on touch screens.
        touchTarget: "44px",
        control: {
            // Round icon buttons, such as carousel arrows.
            md: "40px",
        },
        button: {
            minWidth: "92px",
        },
        avatar: "48px",
        windowDot: "12px",
        // The short line beside an eyebrow label.
        eyebrowRule: "26px",
        spinner: "13px",
    },

    borderWidth: BORDER_WIDTH,

    textDecoration: {
        // Gap between text and its underline. Thickness uses borderWidth.
        offset: "2px",
    },
} as const

// -------------------------------------------------------------------------
// CSS variables, computed once at module load.
//
// Tone variables are left out on purpose. Spec components spread allCSSVars
// on their root element, and a --tone-* value there would override the one
// PageTone sets for the page.
// -------------------------------------------------------------------------

function flattenColorsToCSSVars(
    obj: Record<string, any>,
    prefix = "--color"
): Record<string, string> {
    let out: Record<string, string> = {}
    for (const [key, val] of Object.entries(obj)) {
        const varKey = `${prefix}-${key}`
        if (typeof val === "string") {
            out[varKey] = val
        } else {
            out = { ...out, ...flattenColorsToCSSVars(val, varKey) }
        }
    }
    return out
}

// For the newer categories. Converts camelCase keys to kebab case and never
// abbreviates the category: zIndex.header becomes --z-index-header.
function toKebabCase(key: string): string {
    return key.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
}

function flattenToCSSVars(
    obj: Record<string, any>,
    prefix: string
): Record<string, string> {
    let out: Record<string, string> = {}
    for (const [key, val] of Object.entries(obj)) {
        const varKey = `${prefix}-${toKebabCase(key)}`
        if (typeof val === "string" || typeof val === "number") {
            out[varKey] = String(val)
        } else {
            out = { ...out, ...flattenToCSSVars(val, varKey) }
        }
    }
    return out
}

export const allCSSVars: Record<string, string> = {
    ...flattenColorsToCSSVars(theme.colors),
    ...Object.fromEntries(
        Object.entries(theme.spacing).map(([k, v]) => [`--space-` + k, v])
    ),
    ...Object.fromEntries(
        Object.entries(theme.radius).map(([k, v]) => [`--radius-` + k, v])
    ),
    ...Object.fromEntries(
        Object.entries(theme.elevation).map(([k, v]) => [`--elevation-` + k, v])
    ),
    // The four categories above keep their short prefixes because existing
    // components already use them. Every category below uses its full name.
    ...flattenToCSSVars(theme.outline, "--outline"),
    ...flattenToCSSVars(theme.letterSpacing, "--letter-spacing"),
    ...flattenToCSSVars(theme.layout, "--layout"),
    ...flattenToCSSVars(theme.zIndex, "--z-index"),
    ...flattenToCSSVars(theme.effects, "--effects"),
    ...flattenToCSSVars(theme.motion, "--motion"),
    ...flattenToCSSVars(theme.size, "--size"),
    ...flattenToCSSVars(theme.borderWidth, "--border-width"),
    ...flattenToCSSVars(theme.textDecoration, "--text-decoration"),
}

// -------------------------------------------------------------------------
// Contrast helpers
// -------------------------------------------------------------------------

export function relativeLuminance(color: string) {
    const rgb = parseColorToRgb(color)
    if (!rgb) return null
    const [rs, gs, bs] = [rgb.r, rgb.g, rgb.b].map((c) => {
        const s = c / 255
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
    })
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

// Returns null when either color can't be parsed, so callers can show
// "N/A" instead of a made up ratio.
export function calculateContrastRatio(colorA: string, colorB: string) {
    const lumA = relativeLuminance(colorA)
    const lumB = relativeLuminance(colorB)
    if (lumA === null || lumB === null) return null
    const [lighter, darker] = lumA > lumB ? [lumA, lumB] : [lumB, lumA]
    return (lighter + 0.05) / (darker + 0.05)
}

// WCAG 2.x AA: normal text needs 4.5:1. Large text (24px and up, or 18.66px
// and up when bold) needs 3:1.
export function meetsAA(ratio: number | null, isLargeText: boolean) {
    if (ratio === null) return false
    return ratio >= (isLargeText ? 3 : 4.5)
}

// -------------------------------------------------------------------------
// Color pairs for the accessibility matrix
//
// Built from the theme, not a hand kept list: text tiers on background
// variants, every semantic fill with its on fill text, and the primary
// button. A new semantic tone or text tier shows up automatically.
// -------------------------------------------------------------------------
export interface ColorPair {
    name: string
    fg: string
    bg: string
    usage: string
    isLargeText: boolean
}

function capitalize(s: string) {
    return s.charAt(0).toUpperCase() + s.slice(1)
}

// The text color for a saturated fill: filled button, badge or alert.
export function getOnFillText(): string {
    return theme.colors.text.onSemantic
}

export function generateColorPairs(): ColorPair[] {
    const bg = theme.colors.background
    const text = theme.colors.text
    const primaryFill = theme.colors.brand.primary[600]
    const primaryText = getOnFillText()
    // Inline links use primary[700]: primary[600] is 4.39:1 on
    // background.subtle and fails 4.5:1 (decision 2026-10-12).
    const linkColor = theme.colors.brand.primary[700]

    const pairs: ColorPair[] = []

    pairs.push({
        name: "Primary Button Text",
        fg: primaryText,
        bg: primaryFill,
        usage: "Primary Button Fill",
        isLargeText: false,
    })

    pairs.push({
        name: "Link Text",
        fg: linkColor,
        bg: bg.default,
        usage: "Links / Nav",
        isLargeText: false,
    })

    const textTiers: Array<[string, "primary" | "secondary"]> = [
        ["Primary", "primary"],
        ["Secondary", "secondary"],
    ]
    const bgVariants: Array<[string, "default" | "subtle"]> = [
        ["Default", "default"],
        ["Subtle", "subtle"],
    ]
    for (const [tierLabel, tierKey] of textTiers) {
        for (const [bgLabel, bgKey] of bgVariants) {
            pairs.push({
                name: `${tierLabel} Text on ${bgLabel} Background`,
                fg: text[tierKey],
                bg: bg[bgKey],
                usage: `${tierLabel} Body Copy`,
                isLargeText: false,
            })
        }
    }

    const semanticKeys = ["error", "info", "success", "warning"] as const
    for (const key of semanticKeys) {
        const toneColors = theme.colors.semantic[key]
        pairs.push({
            name: `Semantic Alert: ${capitalize(key)}`,
            fg: primaryText,
            bg: toneColors.default,
            usage: `${capitalize(key)} Fill`,
            isLargeText: false,
        })
    }

    return pairs
}

// -------------------------------------------------------------------------
// Semantic aliases
//
// Names roles instead of palette steps, so a component asks for
// action.primary instead of knowing it is brand.primary[600].
// -------------------------------------------------------------------------
export interface SemanticTokens {
    surface: { primary: string; subtle: string; inverse: string }
    text: {
        primary: string
        secondary: string
        muted: string
        onDark: string
        onSemantic: string
        disabled: string
    }
    border: { default: string; active: string; strong: string }
    // Button fills. primary is the resting fill, primaryHover and
    // primaryPressed the two interaction states. disabled is text.primary
    // at 12% alpha, so it follows text.primary if that changes.
    action: {
        primary: string
        primaryHover: string
        primaryPressed: string
        accent: string
        disabled: string
    }
}

export function getSemanticTokens(): SemanticTokens {
    return {
        surface: {
            primary: theme.colors.background.default,
            subtle: theme.colors.background.subtle,
            inverse: theme.colors.background.inverse,
        },
        text: {
            primary: theme.colors.text.primary,
            secondary: theme.colors.text.secondary,
            muted: theme.colors.text.muted,
            onDark: theme.colors.text.onDark,
            onSemantic: theme.colors.text.onSemantic,
            disabled: theme.colors.text.disabled,
        },
        border: {
            default: theme.colors.border.default,
            active: theme.colors.brand.primary[600],
            strong: theme.colors.border.strong,
        },
        action: {
            primary: theme.colors.brand.primary[600],
            primaryHover: theme.colors.brand.primary[700],
            primaryPressed: theme.colors.brand.primary[800],
            accent: theme.colors.brand.accent.default,
            disabled: withAlpha(theme.colors.text.primary, 0.12),
        },
    }
}

// -------------------------------------------------------------------------
// Spacing aliases
//
// Friendlier names for common steps of theme.spacing. Same values, no new
// source of truth.
// -------------------------------------------------------------------------
export const spacingAliases: Record<string, keyof typeof theme.spacing> = {
    xs: 1,
    sm: 2,
    md: 4,
    lg: 8,
    xl: 12,
    "2xl": 16,
    "3xl": 24,
    "4xl": 32,
    "5xl": 64,
}

// -------------------------------------------------------------------------
// Semantic spacing
//
// Groups spacing steps by job: padding insets, inline gaps, vertical
// stacks. Every entry reads from theme.spacing except fluid.*, which are
// clamp() expressions with no fixed equivalent.
// -------------------------------------------------------------------------
export const semanticSpacing = {
    inset: {
        compact: theme.spacing[2], // 8px
        default: theme.spacing[4], // 16px
        card: theme.spacing[6], // 24px
        hero: theme.spacing[12], // 48px
    },
    inline: {
        xs: theme.spacing[1], // 4px
        sm: theme.spacing[2], // 8px
        md: theme.spacing[4], // 16px
    },
    stack: {
        tight: theme.spacing[2], // 8px
        default: theme.spacing[4], // 16px
        loose: theme.spacing[8], // 32px
        section: theme.spacing[16], // 64px
    },
    fluid: {
        // Between page sections, relative to the viewport (vw). Inside a
        // card or grid column, use the component* pair instead.
        sectionCompact: "clamp(32px, 5vw, 64px)", // Sub blocks within one section
        sectionStandard: "clamp(48px, 7vw, 96px)", // Between distinct page sections
        sectionLarge: "clamp(64px, 9vw, 128px)", // Around a hero or major visual break
        // Relative to the container (cqw). The wrapper needs
        // containerType: "inline-size" for these to resolve.
        componentCompact: "clamp(16px, 5cqw, 32px)",
        componentStandard: "clamp(24px, 6cqw, 48px)",
        heroGap: "clamp(32px, 5vw, 80px)",
        contentBlock: "clamp(24px, 4vw, 60px)",
    },
} as const

// -------------------------------------------------------------------------
// Breakpoints and grid
//
// phone is where buttons go full width and stack. It matches where the
// headers already stacked their buttons before this token existed.
// -------------------------------------------------------------------------
export const breakpoints = {
    mobile: 375,
    phone: 480,
    tablet: 768,
    desktop: 1024,
    wide: 1440,
}

export const gridColumns = {
    mobile: 4,
    tablet: 8,
    desktop: 12,
}

// -------------------------------------------------------------------------
// Iconography
// -------------------------------------------------------------------------
export const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
}
// Optical inset from the bounding box edge to the visible glyph, so icons
// from different sources line up at the same size.
export const iconBoundingBoxInset = 2
// Stroke width for outline icons.
export const iconStroke = {
    default: 1.75,
}

// -------------------------------------------------------------------------
// Helpers for atoms
//
// breakpoints, iconSizes and iconBoundingBoxInset are plain numbers. Atoms
// add units through these helpers, never by writing a value.
// -------------------------------------------------------------------------

// A number of CSS pixels as a length: px(20) is "20px".
export function px(value: number): string {
    return `${value}px`
}

// Media or container query condition for widths below a breakpoint:
// below(breakpoints.phone) is "(max-width: 479.98px)". The .02 keeps the
// breakpoint itself out, matching Framer's breakpoint ranges.
export function below(breakpoint: number): string {
    return `(max-width: ${breakpoint - 0.02}px)`
}

// A transition for named properties only, never "all": duration
// motion.duration.smooth and easing motion.easing.gentle, the same timing
// as transitions.smooth.
//   transitionOf(["background-color", "transform"])
export function transitionOf(properties: readonly string[]): string {
    return properties.map((name) => `${name} ${theme.motion.duration.smooth} ${theme.motion.easing.gentle}`).join(", ")
}

// -------------------------------------------------------------------------
// Gradients
//
// Every stop reads from the palette, so a palette change flows through.
//   card: fills for ProjectCard and similar cards. Strong enough for text.
//   page: whole page washes, nearly invisible behind content.
//   organic: soft blob shapes, meant for a blurred layer with grainOverlay.
// Gradients with accent stops are purple and belong on personal pages only.
// -------------------------------------------------------------------------
const GLOW_SAGE_14 = withAlphaCompact(p.color.brand.primary[500], 0.14)
const GLOW_SAGE_16 = withAlphaCompact(p.color.brand.primary[500], 0.16)
const GLOW_ACCENT_9 = withAlphaCompact(p.color.brand.accent.default, 0.09)
const GLOW_ACCENT_11 = withAlphaCompact(p.color.brand.accent.default, 0.11)
const GLOW_ACCENT_12 = withAlphaCompact(p.color.brand.accent.default, 0.12)

export const gradients = {
    card: {
        softSage: `linear-gradient(135deg, ${theme.colors.brand.primary[100]} 0%, ${theme.colors.background.subtle} 55%, ${theme.colors.background.default} 100%)`,
        sageDepth: `linear-gradient(135deg, ${theme.colors.brand.primary[200]} 0%, ${theme.colors.brand.primary[700]} 100%)`,
        duotoneAccent: `linear-gradient(135deg, ${theme.colors.brand.primary[600]} 0%, ${theme.colors.text.muted} 50%, ${theme.colors.brand.accent.default} 100%)`,
        deepInk: `linear-gradient(160deg, ${theme.colors.brand.primary[900]} 0%, ${theme.colors.background.inverse} 100%)`,
        sageDepthSubtle: `linear-gradient(135deg, ${theme.colors.brand.primary[300]} 0%, ${theme.colors.brand.primary[500]} 100%)`,
        accentWash: `linear-gradient(135deg, ${theme.colors.brand.accent.faint} 0%, ${theme.colors.brand.accent.strong} 100%)`,
    },
    page: {
        whisper: `radial-gradient(ellipse 900px 460px at 50% -15%, ${theme.colors.brand.primary[100]} 0%, ${theme.colors.background.default} 65%)`,
        cornerDrift: `linear-gradient(160deg, ${theme.colors.brand.primary[100]} 0%, ${theme.colors.background.default} 40%, ${theme.colors.background.default} 100%)`,
        dualGlow: `radial-gradient(circle at 12% 15%, ${GLOW_SAGE_14} 0%, transparent 42%), radial-gradient(circle at 88% 90%, ${GLOW_ACCENT_9} 0%, transparent 42%), ${theme.colors.background.default}`,
        hush: `linear-gradient(180deg, ${theme.colors.background.subtle} 0%, ${theme.colors.background.default} 50%, ${theme.colors.background.default} 100%)`,
        accentWhisper: `radial-gradient(ellipse 900px 460px at 50% -15%, ${theme.colors.brand.accent.soft} 0%, ${theme.colors.background.default} 65%)`,
        fourCorners: `radial-gradient(circle at 0% 0%, ${GLOW_SAGE_14} 0%, transparent 32%), radial-gradient(circle at 100% 0%, ${GLOW_ACCENT_11} 0%, transparent 32%), radial-gradient(circle at 0% 100%, ${GLOW_ACCENT_11} 0%, transparent 32%), radial-gradient(circle at 100% 100%, ${GLOW_SAGE_14} 0%, transparent 32%), ${theme.colors.background.default}`,
    },
    organic: {
        sageCream: `radial-gradient(ellipse 70% 55% at 30% 20%, ${theme.colors.brand.primary[400]} 0%, transparent 60%), radial-gradient(ellipse 65% 50% at 75% 45%, ${theme.colors.brand.primary[600]} 0%, transparent 55%), radial-gradient(ellipse 80% 60% at 40% 85%, ${theme.colors.brand.primary[100]} 0%, transparent 65%), ${theme.colors.background.subtle}`,
        sageAccent: `radial-gradient(ellipse 65% 50% at 25% 15%, ${theme.colors.brand.primary[500]} 0%, transparent 58%), radial-gradient(ellipse 70% 55% at 80% 30%, ${theme.colors.brand.accent.subtle} 0%, transparent 55%), radial-gradient(ellipse 75% 60% at 45% 90%, ${theme.colors.brand.accent.default} 0%, transparent 62%), ${theme.colors.background.subtle}`,
        singleGlow: `radial-gradient(circle at 50% 42%, ${theme.colors.brand.primary[400]} 0%, transparent 42%), ${theme.colors.background.default}`,
        verticalHush: `linear-gradient(180deg, ${theme.colors.brand.primary[100]} 0%, ${theme.colors.background.subtle} 45%, ${theme.colors.brand.primary[200]} 100%)`,
        verticalHushAccent: `linear-gradient(180deg, ${theme.colors.brand.accent.faint} 0%, ${theme.colors.brand.accent.soft} 45%, ${theme.colors.brand.accent.subtle} 100%)`,
    },
} as const

// -------------------------------------------------------------------------
// Animated gradients
//
// Gradient stops can't animate, so these drift through background-position
// on an oversized background. The animation names a @keyframes rule that
// ensureSharedStyles() in SharedStyles.tsx injects and turns off under
// prefers-reduced-motion.
// -------------------------------------------------------------------------
export const animatedGradients = {
    drift: {
        background: `radial-gradient(circle, ${theme.colors.brand.primary[100]} 0%, ${theme.colors.background.default} 55%)`,
        backgroundSize: "220% 220%",
        animation: "pg-drift-move 26s ease-in-out infinite alternate",
    },
    breathe: {
        background: `radial-gradient(circle at 15% 20%, ${GLOW_SAGE_16} 0%, transparent 40%), radial-gradient(circle at 85% 85%, ${GLOW_ACCENT_12} 0%, transparent 40%), ${theme.colors.background.default}`,
        backgroundSize: "160% 160%",
        animation: "pg-breathe-move 20s ease-in-out infinite alternate",
    },
} as const

// -------------------------------------------------------------------------
// Grain overlay
//
// Texture for gradients.organic: an inline SVG noise filter, no image file.
// Apply as its own absolutely positioned layer above the gradient. Keep
// mixBlendMode and opacity as given; they were tuned together.
// -------------------------------------------------------------------------
export const grainOverlay = {
    backgroundImage:
        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
    backgroundSize: "180px 180px",
    mixBlendMode: "overlay" as const,
    opacity: 0.5,
}
