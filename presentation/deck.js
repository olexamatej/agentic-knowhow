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

  const descent = document.querySelector(".descent")
  const track = descent.querySelector(".track")
  const path = track.querySelector("path")
  const rider = track.querySelector(".rider")
  const compact = matchMedia("(max-width: 760px)")
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
  const stops = slides.flatMap((slide, index) => {
    const name = slide.querySelector("[data-level]")?.dataset.level
    if (!name) return []
    const link = document.createElement("a")
    link.href = "#" + slide.id
    link.title = name
    track.append(link)
    return [{ name, index, link }]
  })

  // Each bend mirrors the last one, so stops are equally spaced along the path.
  function drawTrack() {
    const step = 100 / Math.max(1, stops.length - 1)
    let d = "M 30 0"
    stops.forEach(({ name, link }, i) => {
      const x = i % 2 ? 70 : 30
      const y = i * step
      if (i) d += ` C 50 ${y - step} ${i % 2 ? 84 : 16} ${y} ${x} ${y}`
      link.textContent = i + 1
      link.setAttribute("aria-label", `Level ${i + 1} · ${name}`)
      link.style.left = (compact.matches ? y : x) + "%"
      link.style.top = y + "%"
    })
    path.setAttribute("d", compact.matches ? "M 0 0 L 100 100" : d)
  }

  let level = -1
  let distance = 0
  let animation
  function showLevel(index, resize = false) {
    const nextLevel = stops.findLastIndex(stop => stop.index <= index)
    if (level === nextLevel && !resize) return
    cancelAnimationFrame(animation)
    const animate = level >= 0 && !resize && !reducedMotion.matches
    level = nextLevel
    descent.hidden = level < 0
    if (descent.hidden) return

    descent.querySelector("small").textContent = `Level ${level + 1} / ${stops.length}`
    descent.querySelector("strong").textContent = stops[level].name
    stops.forEach(({ link }, i) => {
      link.setAttribute("aria-current", i === level ? "step" : "false")
      link.classList.toggle("passed", i < level)
    })
    const pose = level === 0 ? 0 : level === stops.length - 1 ? 2 : 1
    Array.from(rider.children).forEach((img, i) => { img.hidden = i !== pose })

    const start = distance
    const end = level / Math.max(1, stops.length - 1)
    const length = path.getTotalLength()
    const started = performance.now()
    function slideToStop(now) {
      const t = animate ? Math.min(1, Math.max(0, now - started) / 650) : 1
      distance = start + (end - start) * (1 - Math.cos(Math.PI * t)) / 2
      const point = path.getPointAtLength(length * distance)
      rider.style.left = point.x + "%"
      rider.style.top = point.y + "%"
      if (t < 1) animation = requestAnimationFrame(slideToStop)
    }
    slideToStop(started)
  }
  drawTrack()
  compact.addEventListener("change", () => {
    drawTrack()
    showLevel(current, true)
  })

  function show(index) {
    current = Math.min(Math.max(index, 0), slides.length - 1)
    slides.forEach((slide, i) => { slide.hidden = i !== current })
    previous.disabled = current === 0
    next.disabled = current === slides.length - 1
    position.value = `${current + 1} / ${slides.length}`
    progress.setAttribute("aria-valuenow", current + 1)
    progress.firstElementChild.style.width = `${(current + 1) / slides.length * 100}%`
    showLevel(current)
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
