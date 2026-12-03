// Static medium pill from Portfolio-framer's Components/UI/Chips.tsx.
// The Astro port shares its soft and filled variants without canvas controls.
export function Chip({ label, variant = "soft" }: { label: string; variant?: "soft" | "filled" }) {
  return <span className="skill-chip" data-variant={variant}>{label}</span>
}
