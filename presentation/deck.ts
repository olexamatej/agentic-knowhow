import { mkdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import type { Element, Root, RootContent } from "hast"
import { toHtml } from "hast-util-to-html"
import { visit } from "unist-util-visit"
import type { QuartzEmitterPlugin } from "./quartz/plugins/types"
import type { FilePath } from "./quartz/util/path"

interface Slide {
  heading: Element
  content: RootContent[]
  notes: RootContent[]
}

function splitSlides(nodes: RootContent[]) {
  const slides: Slide[] = []
  let slide: Slide | undefined
  let inNotes = false

  for (const node of nodes) {
    if (node.type === "element" && ["h1", "h2"].includes(node.tagName)) {
      slide = { heading: node, content: [], notes: [] }
      slides.push(slide)
      inNotes = false
    } else if (node.type === "element" && node.tagName === "h3" && toHtml(node) === "<h3>Speaker notes</h3>") {
      inNotes = true
    } else if (slide) {
      if (inNotes) slide.notes.push(node)
      else slide.content.push(node)
    }
  }

  return slides
}

async function inlineImages(tree: Root, directory: string) {
  const assets = new Map<string, Promise<string>>()
  const updates: Promise<void>[] = []

  visit(tree, "element", (element) => {
    if (element.tagName !== "img") return
    const source = element.properties.src
    if (typeof source !== "string" || !/^assets\/[\w-]+\.webp$/.test(source)) {
      throw new Error("Slide images must be local WebP files in content/assets.")
    }

    let data = assets.get(source)
    if (!data) {
      data = readFile(join(directory, source)).then(bytes => `data:image/webp;base64,${bytes.toString("base64")}`)
      assets.set(source, data)
    }
    updates.push(data.then(uri => { element.properties.src = uri }))
  })

  await Promise.all(updates)
}

export const SlideDeck: QuartzEmitterPlugin = () => ({
  name: "SlideDeck",
  async emit(ctx, content) {
    const source = content.find(([, file]) => file.data.slug === "index")
    if (!source) throw new Error("SlideDeck needs content/index.md.")

    await inlineImages(source[0], ctx.argv.directory)
    const slides = splitSlides(source[0].children)
    if (!slides.length) throw new Error("Start each slide with a Markdown heading.")

    const [css, script] = await Promise.all([
      readFile("deck.css", "utf8"),
      readFile("deck.js", "utf8"),
    ])
    const html = slides.map((slide, index) => {
      const number = index + 1
      const variant = index === 0 ? " cover" : index === slides.length - 1 ? " finale" : ""
      slide.heading.properties = { ...slide.heading.properties, id: `heading-${number}` }
      const slope = index === 0
        ? '<div class="slope" aria-hidden="true">' +
          Array.from({ length: 8 }, (_, step) => `<span style="--step:${step}"></span>`).join("") + '</div>'
        : ""

      return `<section class="slide${variant}" id="slide-${number}" aria-labelledby="heading-${number}">
        <div class="slide-content">
          ${toHtml(slide.heading)}
          ${toHtml(slide.content)}
        </div>
        ${slope}
        <aside class="speaker-notes" id="notes-${number}" hidden aria-label="Speaker notes">
          ${toHtml(slide.notes)}
        </aside>
      </section>`
    }).join("\n")
    const document = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="generator" content="Quartz">
  <title>The Slippery Slope of Vibe Coding</title>
  <style>${css}</style>
</head>
<body>
  <header class="masthead">
    <span class="brand"><span class="brand-mark" aria-hidden="true"></span>Agentic Know-how</span>
    <div class="presenter-controls" hidden>
      <button type="button" id="notes" aria-pressed="false" title="Speaker notes (N)">Notes <kbd>N</kbd></button>
      <button type="button" id="fullscreen" title="Toggle fullscreen (F)">Fullscreen <kbd>F</kbd></button>
    </div>
  </header>
  <main class="deck">${html}</main>
  <footer class="navigation" aria-label="Slide navigation" hidden>
    <div class="progress" role="progressbar" aria-label="Deck progress" aria-valuemin="1" aria-valuemax="${slides.length}" aria-valuenow="1"><span></span></div>
    <output id="position" aria-live="polite"></output>
    <button type="button" id="previous" aria-label="Previous slide" title="Previous slide (left arrow)">←</button>
    <button type="button" id="next" aria-label="Next slide" title="Next slide (right arrow)">→</button>
  </footer>
  <script>${script}</script>
</body>
</html>`
    const path = join(ctx.argv.output, "index.html") as FilePath
    await mkdir(ctx.argv.output, { recursive: true })
    await writeFile(path, document)
    return [path]
  },
})
