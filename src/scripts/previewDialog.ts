// Opens and closes the preview dialogs: the Recent work project previews and
// the About dialog. Plain script text, set inline by
// index.astro, so it ships no module and the
// dialogs work before anything else loads.
//
// A trigger carries data-preview-open="<dialog id>". Inside a dialog,
// data-preview-close closes it. showModal() makes the page behind inert,
// keeps focus inside and closes on Escape.
export const previewDialogScript = `
(function () {
  var opener = null
  // Project gallery: a thumbnail button swaps the large image, its alt
  // text, the counter and the title (the caption is a polite live region).
  // The selected thumbnail carries aria-current. Instant, no animation.
  var showImage = function (thumb) {
    var gallery = thumb.closest("[data-gallery]")
    var main = gallery.querySelector("[data-gallery-main]")
    main.alt = thumb.getAttribute("data-alt")
    main.src = thumb.getAttribute("data-src")
    gallery.querySelector("[data-gallery-count]").textContent = thumb.getAttribute("data-count")
    gallery.querySelector("[data-gallery-title]").textContent = thumb.getAttribute("data-title")
    gallery.querySelectorAll("[data-gallery-thumb]").forEach(function (other) {
      if (other === thumb) other.setAttribute("aria-current", "true")
      else other.removeAttribute("aria-current")
    })
  }
  // Left and right arrows move between thumbnails and show that image.
  document.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    var thumb = event.target instanceof Element ? event.target.closest("[data-gallery-thumb]") : null
    if (!thumb) return
    var thumbs = Array.prototype.slice.call(thumb.closest("[data-gallery]").querySelectorAll("[data-gallery-thumb]"))
    var next = thumbs[thumbs.indexOf(thumb) + (event.key === "ArrowRight" ? 1 : -1)]
    if (!next) return
    event.preventDefault()
    next.focus()
    showImage(next)
  })
  document.addEventListener("click", function (event) {
    var target = event.target instanceof Element ? event.target : null
    if (!target) return
    var thumb = target.closest("[data-gallery-thumb]")
    if (thumb) {
      showImage(thumb)
      return
    }
    var open = target.closest("[data-preview-open]")
    if (open) {
      var dialog = document.getElementById(open.getAttribute("data-preview-open"))
      if (!dialog || typeof dialog.showModal !== "function") return
      opener = open
      // Gallery images load only now (see ProjectGallery in Sections.tsx).
      dialog.querySelectorAll("img[data-open-src]").forEach(function (img) {
        img.src = img.getAttribute("data-open-src")
        img.removeAttribute("data-open-src")
      })
      dialog.showModal()
      dialog.querySelector(".work-preview__body").scrollTop = 0
      return
    }
    // Close button, a call to action, or a click on the backdrop.
    var closer = target.closest("[data-preview-close]")
    if (closer) closer.closest("dialog").close()
    else if (target instanceof HTMLDialogElement && target.matches("[data-preview]")) target.close()
  })
  // Focus goes back to whatever opened the dialog, unless the visitor left
  // through a link to another part of the page. preventScroll: a card that
  // is half off screen in the Recent work carousel stays where it was.
  document.querySelectorAll("[data-preview]").forEach(function (dialog) {
    dialog.addEventListener("close", function () {
      var active = document.activeElement
      var followedLink = active instanceof HTMLAnchorElement && dialog.contains(active)
      // The project gallery starts from its first image next time.
      var firstThumb = dialog.querySelector("[data-gallery-thumb]")
      if (firstThumb) showImage(firstThumb)
      if (opener && !followedLink) opener.focus({ preventScroll: true })
      opener = null
    })
  })
})()
`
