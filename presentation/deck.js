{
  const slides = [...document.querySelectorAll(".slide")]
  const previous = document.querySelector("#previous")
  const next = document.querySelector("#next")
  const position = document.querySelector("#position")
  const progress = document.querySelector(".progress")
  const notesButton = document.querySelector("#notes")
  const fullscreenButton = document.querySelector("#fullscreen")
  let current = 0
  let notesVisible = false

  function show(index) {
    current = Math.min(Math.max(index, 0), slides.length - 1)
    slides.forEach((slide, i) => { slide.hidden = i !== current })
    previous.disabled = current === 0
    next.disabled = current === slides.length - 1
    position.value = `${current + 1} / ${slides.length}`
    progress.setAttribute("aria-valuenow", current + 1)
    progress.firstElementChild.style.width = `${(current + 1) / slides.length * 100}%`
    showNotes()
    slides[current].scrollTop = 0
  }

  function showNotes() {
    slides.forEach((slide, i) => {
      slide.querySelector(".speaker-notes").hidden = !notesVisible || i !== current
    })
    notesButton.setAttribute("aria-pressed", notesVisible)
    notesButton.setAttribute("aria-controls", `notes-${current + 1}`)
  }

  function readHash() {
    const index = slides.findIndex(slide => `#${slide.id}` === location.hash)
    show(index < 0 ? 0 : index)
  }

  function move(index) {
    if (index >= 0 && index < slides.length && index !== current) {
      location.hash = slides[index].id
    }
  }

  function toggleNotes() {
    notesVisible = !notesVisible
    showNotes()
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else if (document.fullscreenEnabled) await document.documentElement.requestFullscreen()
    } catch (error) {
      console.warn("The browser could not switch fullscreen mode.", error)
    }
  }

  document.documentElement.classList.add("js")
  document.querySelector(".presenter-controls").hidden = false
  document.querySelector(".navigation").hidden = false
  fullscreenButton.hidden = !document.fullscreenEnabled
  previous.addEventListener("click", () => move(current - 1))
  next.addEventListener("click", () => move(current + 1))
  notesButton.addEventListener("click", toggleNotes)
  fullscreenButton.addEventListener("click", toggleFullscreen)
  window.addEventListener("hashchange", readHash)
  document.addEventListener("fullscreenchange", () => {
    fullscreenButton.setAttribute("aria-pressed", Boolean(document.fullscreenElement))
  })

  const shortcuts = {
    ArrowRight: () => move(current + 1),
    PageDown: () => move(current + 1),
    ArrowLeft: () => move(current - 1),
    PageUp: () => move(current - 1),
    Home: () => move(0),
    End: () => move(slides.length - 1),
    " ": () => move(current + 1),
    n: toggleNotes,
    f: toggleFullscreen,
  }

  document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return
    if (event.key === " " && event.target instanceof Element && event.target.closest("button, a")) return
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
    if (!Object.hasOwn(shortcuts, key)) return
    event.preventDefault()
    shortcuts[key]()
  })

  readHash()
}
