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
  document.addEventListener("click", function (event) {
    var target = event.target instanceof Element ? event.target : null
    if (!target) return
    var open = target.closest("[data-preview-open]")
    if (open) {
      var dialog = document.getElementById(open.getAttribute("data-preview-open"))
      if (!dialog || typeof dialog.showModal !== "function") return
      opener = open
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
      if (opener && !followedLink) opener.focus({ preventScroll: true })
      opener = null
    })
  })
})()
`
