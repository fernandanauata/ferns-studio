// The footer's "two little birds" popover: opens on hover (mouse), keyboard
// focus or a tap, and sits next to its button inside the viewport. Shared
// by every page that has the footer.
const root = document.documentElement
const trigger = document.querySelector<HTMLButtonElement>("[data-birds-trigger]")
const popover = document.querySelector<HTMLElement>("[data-birds-popover]")

if (trigger && popover && typeof popover.showPopover === "function") {
  let mode: "hover" | "focus" | "pinned" | undefined
  let leave: number | undefined
  const isOpen = () => popover.matches(":popover-open")
  const cancelLeave = () => window.clearTimeout(leave)

  const position = () => {
    if (!isOpen()) return
    const anchor = trigger.getBoundingClientRect()
    const panel = popover.getBoundingClientRect()
    const gutter = parseFloat(getComputedStyle(root).getPropertyValue("--layout-gutter-mobile"))
    const width = root.clientWidth
    const height = root.clientHeight
    const left = Math.max(gutter, Math.min(anchor.left, width - panel.width - gutter))
    const preferredTop = anchor.top - panel.height >= gutter ? anchor.top - panel.height : anchor.bottom
    const top = Math.max(gutter, Math.min(preferredTop, height - panel.height - gutter))
    popover.style.left = `${left}px`
    popover.style.top = `${top}px`
  }

  const open = (nextMode: NonNullable<typeof mode>) => {
    cancelLeave()
    mode = nextMode
    if (!isOpen()) popover.showPopover()
    position()
  }

  const closeAfterHover = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return
    cancelLeave()
    leave = window.setTimeout(() => {
      if (mode === "hover" && isOpen()) popover.hidePopover()
    }, 120)
  }

  trigger.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") return
    cancelLeave()
    if (!isOpen()) open("hover")
  })
  trigger.addEventListener("pointerleave", closeAfterHover)
  popover.addEventListener("pointerenter", cancelLeave)
  popover.addEventListener("pointerleave", closeAfterHover)
  trigger.addEventListener("focus", () => {
    if (trigger.matches(":focus-visible")) open("focus")
  })
  trigger.addEventListener("blur", () => {
    if (mode === "focus" && isOpen()) popover.hidePopover()
  })
  trigger.addEventListener("click", (event) => {
    event.preventDefault()
    if (mode === "pinned" && isOpen()) popover.hidePopover()
    else open("pinned")
  })
  popover.addEventListener("beforetoggle", (event) => {
    const expanded = event.newState === "open"
    trigger.setAttribute("aria-expanded", String(expanded))
    if (!expanded) mode = undefined
  })
  window.addEventListener("scroll", position, { passive: true })
  window.addEventListener("resize", position)
  new ResizeObserver(position).observe(popover)
}

export {}
