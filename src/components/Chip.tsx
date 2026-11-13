// The static soft pill from Portfolio-framer's Components/UI/Chips.tsx,
// adapted for Astro without Framer canvas controls.
export function Chip({ label }: { label: string }) {
  return <span className="skill-chip">{label}</span>
}
