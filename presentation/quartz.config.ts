import type { QuartzConfig } from "./quartz/cfg"
import { GitHubFlavoredMarkdown } from "./quartz/plugins/transformers/gfm"
import { SlideDeck } from "./deck"

const colors = {
  light: "#fffcf6",
  lightgray: "#e5dfd3",
  gray: "#958e80",
  darkgray: "#555048",
  dark: "#25241f",
  secondary: "#3737ba",
  tertiary: "#50533d",
  highlight: "#edeafd",
  textHighlight: "#edf0ad",
}

const config: QuartzConfig = {
  configuration: {
    pageTitle: "The Slippery Slope of Vibe Coding",
    locale: "en-US",
    enableSPA: false,
    enablePopovers: false,
    analytics: null,
    ignorePatterns: [],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "local",
      cdnCaching: false,
      typography: { header: "sans-serif", body: "sans-serif", code: "monospace" },
      colors: { lightMode: colors, darkMode: colors },
    },
  },
  plugins: {
    transformers: [GitHubFlavoredMarkdown({ linkHeadings: false })],
    filters: [],
    emitters: [SlideDeck()],
  },
}

export default config
