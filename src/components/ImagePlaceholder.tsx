import { images, type ImageId } from "../data/images.ts"

// One image slot from src/data/images.ts. While src is null it draws a
// dashed placeholder (border.strong on brand.primary[100]) with the slot name
// and target size. Once src is set it renders the image at the same aspect
// ratio, so the layout never shifts. data-empty-slot marks unfinished slots
// for npm run check:placeholders.

export interface ImagePlaceholderProps {
  id: ImageId
  className?: string
  /** "eager" for the hero image above the fold, "lazy" (default) for the rest. */
  loading?: "eager" | "lazy"
  /** Sets fetchpriority="high" on the image, for the main hero image only. */
  priority?: boolean
  /** "css": the stylesheet sets the box's aspect ratio and crops the image to it. Default: the slot's own ratio. */
  ratio?: "slot" | "css"
  /** Replaces the slot's alt text here only. "" makes this use decorative. */
  alt?: string
}

export function ImagePlaceholder(props: ImagePlaceholderProps) {
  const { id, className, loading = "lazy", priority = false } = props
  const slot = { ...images[id], alt: props.alt ?? images[id].alt }
  const style = props.ratio === "css" ? undefined : { aspectRatio: `${slot.width} / ${slot.height}` }
  const classes = (extra: string) => ["img-slot", extra, className].filter(Boolean).join(" ")

  if (slot.src) {
    return (
      <div className={classes("img-slot--img")} style={style}>
        <img
          src={slot.src}
          alt={slot.alt}
          width={slot.width}
          height={slot.height}
          loading={loading}
          decoding="async"
          {...(priority ? { fetchpriority: "high" } : {})}
        />
      </div>
    )
  }

  const decorative = slot.alt === ""
  return (
    <div
      className={classes("")}
      style={style}
      data-empty-slot={slot.id}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : slot.alt}
      aria-hidden={decorative ? true : undefined}
    >
      <span className="img-slot__label" aria-hidden="true">
        <span className="img-slot__name">{slot.id}</span>
        <span>
          {slot.width} × {slot.height}
        </span>
      </span>
    </div>
  )
}
