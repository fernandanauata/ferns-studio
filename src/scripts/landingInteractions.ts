import "./birdsPopover.ts"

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
