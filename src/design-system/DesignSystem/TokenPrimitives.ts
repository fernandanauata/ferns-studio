// GENERATED FILE. DO NOT EDIT.
// Source: tokens/primitives.tokens.json in the portfolio-framer repo.
// Rebuild with npm run tokens:build. Edit the JSON, never this file.
// Tokens.tsx is the only file that imports this one.

export const primitives = {
    color: {
        brand: {
            primary: {
                100: "#EDF3EE",
                200: "#DCE7DE",
                300: "#C5D5C8",
                400: "#A4BEA8",
                500: "#7F9B80",
                600: "#5C7960",
                700: "#4E6B53",
                800: "#3E5644",
                900: "#2B3E31",
            },
            accent: {
                default: "#6A4C7A",
                soft: "#EDE7F0",
                strong: "#4B3A63",
                subtle: "#D8CEE0",
                faint: "#F8F5F9",
            },
        },
        focus: {
            default: "#4E6B53",
            personal: "#6A4C7A",
        },
        surfaces: {
            light: {
                sage: "#DDEAE0",
                cream: "#F5EDDD",
                blush: "#F3E1DE",
                sky: "#DCE8ED",
                stone: "#E7E3DC",
            },
        },
        text: {
            primary: "#4B4B4B",
            secondary: "#1A1A1A",
            muted: "#6E6E6E",
            onDark: "#FFFFFF",
            onSemantic: "#FFFFFF",
            onTint: "#57745B",
            disabled: "#A0A0A0",
        },
        background: {
            default: "#FAFBFA",
            subtle: "#F2F5F3",
            inverse: "#141414",
            inverseBrand: "#2B3E31",
        },
        border: {
            default: "#C2D2C5",
            strong: "#4E6B53",
            control: "#5C7960",
        },
        semantic: {
            error: {
                default: "#C05050",
                soft: "#F9EAEA",
                strong: "#A94F4F",
            },
            info: {
                default: "#56789A",
                soft: "#EAF1F7",
                strong: "#4C6F8F",
            },
            success: {
                default: "#47805F",
                soft: "#EAF5EF",
                strong: "#427859",
            },
            warning: {
                default: "#9C6A19",
                soft: "#FBF2E3",
                strong: "#896829",
            },
        },
        windowControls: {
            close: "#FF5F57",
            minimize: "#FEBC2E",
            zoom: "#28C840",
        },
        media: {
            white: "#FFFFFF",
        },
    },
    spacing: {
        1: "4px",
        2: "8px",
        3: "12px",
        4: "16px",
        6: "24px",
        8: "32px",
        10: "40px",
        12: "48px",
        16: "64px",
        24: "96px",
        32: "128px",
        64: "256px",
    },
    radius: {
        small: "4px",
        card: "8px",
        container: "12px",
        outer: "16px",
        pill: "12px",
        control: "6px",
        full: "999px",
    },
    elevation: {
        card: "0 1px 2px rgba(26,26,26,0.06), 0 1px 1px rgba(26,26,26,0.04)",
        modal: "0 8px 24px rgba(26,26,26,0.12), 0 2px 6px rgba(26,26,26,0.08)",
    },
} as const
