// Follow the portfolio SectionNav's last section at the measured sticky offset.
const root = document.documentElement
const header = document.querySelector<HTMLElement>(".site-header")

if (header) {
  const links = Array.from(header.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]'))
  const targets = [...new Set(links.map((link) => link.hash))]
    .map((hash) => document.getElementById(hash.slice(1)))
    .filter((section): section is HTMLElement => section !== null)

  let offset = 0
  let activeId = ""
  let pending: HTMLElement | undefined
  let settle: number | undefined
  let frame = 0

  function activate(id: string) {
    if (id === activeId) return
    activeId = id
    for (const link of links) {
      if (link.hash === `#${id}`) link.setAttribute("aria-current", "location")
      else link.removeAttribute("aria-current")
    }
  }

  function update() {
    frame = 0
    if (pending && Math.abs(pending.getBoundingClientRect().top - offset) <= 1) {
      pending = undefined
    }
    if (pending) return

    let current = targets[0]
    for (const section of targets) {
      if (section.getBoundingClientRect().top <= offset + 1) current = section
    }
    if (current) activate(current.id)
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update)
  }

  function settleSoon() {
    window.clearTimeout(settle)
    settle = window.setTimeout(() => {
      pending = undefined
      scheduleUpdate()
    }, 180)
  }

  const measure = () => {
    root.style.setProperty("--page-scroll-offset", `calc(${header.getBoundingClientRect().height}px + var(--space-3))`)
    offset = parseFloat(getComputedStyle(root).scrollPaddingTop)
    scheduleUpdate()
  }

  for (const link of links) {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const target = targets.find((section) => link.hash === `#${section.id}`)
      if (!target) return
      pending = target
      activate(target.id)
      settleSoon()
      if (event.detail === 0) {
        target.tabIndex = -1
        target.focus({ preventScroll: true })
      }
    })
  }

  window.addEventListener("scroll", () => {
    if (pending) settleSoon()
    scheduleUpdate()
  }, { passive: true })
  window.addEventListener("resize", measure)
  new ResizeObserver(measure).observe(header)
  measure()
}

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
