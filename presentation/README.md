# The Slippery Slope of Vibe Coding

Run from the repository root.

```bash
./presentation/start.sh
```

Requires Git, Bash, Node.js 22+, and npm 10.9.2+. The first run downloads Quartz 4.5.2 and installs its locked dependencies. The script opens `presentation/public/index.html` in your default browser. The generated HTML also opens offline as a single file.

Use **← / →** to change slides, **N** for speaker notes, and **F** for fullscreen. Use `./presentation/start.sh --build-only` to generate the file without opening a browser.

Edit [the slides](content/index.md) and rerun the script. Each level-two heading starts a slide. A `### Speaker notes` heading introduces that slide's notes.

Slides can reference a WebP image from `content/assets/`. Quartz embeds the image in the HTML for offline use. Product screenshot sources are linked in the speaker notes.

[Workshop notes](../NOTES.md) · [Quartz](https://github.com/jackyzha0/quartz/tree/v4.5.2)
