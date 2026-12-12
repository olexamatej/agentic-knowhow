# The Slippery Slope of Vibe Coding

Run from the repository root.

```bash
./presentation/start.sh
```

Requires Git, Bash, Node.js 22+, and npm 10.9.2+. The first run downloads Quartz 4.5.2 and installs its locked dependencies. The script opens `presentation/public/index.html` in your default browser. The generated HTML also opens offline as a single file.

Use **← / →** to change slides, **N** for speaker notes, and **F** for fullscreen. Use `./presentation/start.sh --build-only` to generate the file without opening a browser.

Edit [the slides](content/index.md) and rerun the script. Each level-two heading starts a slide. A `### Speaker notes` heading introduces that slide's notes.

Verča moves down the slope when a new level starts. Select a numbered stop to jump to its first slide. On narrow screens the slope runs below the slide. With reduced motion enabled, Verča moves directly to the new stop.

To mark the first slide of a level, add a heading such as `### Level · Subagents` below the slide title. The deck numbers the stops in order and keeps the current level until the next marker.

Slides can reference a WebP image from `content/assets/`. Quartz embeds the image in the HTML for offline use. Product screenshot sources are linked in the speaker notes.

[Workshop notes](../NOTES.md) · [Quartz](https://github.com/jackyzha0/quartz/tree/v4.5.2)

<details>
<summary>Cat photos and generation prompts</summary>

The three asides use original images generated with the built-in ImageGen tool and encoded as WebP. To add one, put an image and its italic caption in a Markdown blockquote.

[Orange tabby](content/assets/cat-nose.webp)

> Square candid cat meme photograph. An orange tabby with a pink nose sniffing the camera lens so close its nose is hilariously huge in the foreground, wide round eyes and splayed whiskers. Fisheye perspective, suburban kitchen. A spontaneous, slightly chaotic, funny phone snapshot, realistic fur and anatomy, natural light. Center the cat so the joke reads at thumbnail size. One photo edge to edge, no border, no words, no text, no humans, no logos.

[Tuxedo cat](content/assets/cat-chair.webp)

> Square candid cat meme photograph. A fluffy black and white tuxedo cat somehow sitting completely upright like a tiny person on a faded mustard armchair, back legs poking out front, belly exposed and an utterly bewildered stare. Medium shot. A spontaneous, slightly chaotic, funny phone snapshot, realistic fur and anatomy, natural light. Center the cat so the joke reads at thumbnail size. One photo edge to edge, no border, no words, no text, no humans, no logos.

[Tabby in a box](content/assets/cat-box.webp)

> Square candid cat meme photograph. A gray tabby lying upside down inside a cardboard shoebox that is clearly too small, head dangling over the edge with a goofy toothy grin and one bent paw in the air. Plain living room floor. A spontaneous, slightly chaotic, funny phone snapshot, realistic fur and anatomy, natural light. Center the cat so the joke reads at thumbnail size. One photo edge to edge, no border, no words, no text, no humans, no logos.

</details>

<details>
<summary>Cover illustration and generation prompt</summary>

[Verča on the slippery slope](content/assets/verca-slope.webp) was created with the built-in ImageGen tool and encoded as WebP with transparency.

> Create one original, square, transparent-background editorial cartoon illustration for the right half of a funny coding workshop title slide. The visual joke is "the slippery slope of vibe coding". Draw a huge steep and very slippery curling lime green waterslide ribbon sweeping down in a big S from upper left to lower right. A single continuous path, wide and clearly visible. Show the SAME fictional adult woman Verča in three successive poses at three separate points down this one slide, like a funny time-lapse comic with no panels. She has a recognizable messy orange-red ponytail, big round dark glasses, cream sweater with coral stripes, dark blue jeans and bright red sneakers. At the top, small, she casually sits on the lip of the slide, typing on a silver laptop showing a simple chat bubble in a browser window. Halfway down, she has picked up speed, sitting on her bum with legs out, ponytail flying, with a dark terminal window displaying a simple >_ icon and two cute little square robot assistants tumbling after her. At the bottom right, the largest figure, she is joyfully sliding feet first, laughing, holding up just her smartphone to check it, with her free hand up and her hair streaming behind. Exaggerated slapstick momentum, tiny cream speed marks and sparkle accents. The characters are on the slide and easy to recognize even when small. Cozy hand-inked comic zine art with chunky dark navy outlines, limited flat screenprint colors, subtle grain, warm cream highlights and very light cream outer sticker edging. This cutout will be on a dark blue-purple background. A single cohesive playful silhouette, generous space at edges, full bodies and slide entirely inside frame. Transparent negative spaces. No title, no words, no numbers, no lettering, no captions or logos, no scenery or background rectangle.

The three poses were generated with the built-in ImageGen tool using the cover as reference. Each prompt began with the same description.

> Using the attached workshop cover as character reference, redraw ONLY ONE isolated sticker of the exact same fictional adult woman Verča. Square canvas, genuinely transparent background. NO green slide, NO ground, NO shadows, NO other copies or phases, no text. She is seated, in mid-slide, bum down near bottom center, left side of her body visible, facing RIGHT with her red shoes pointing toward lower right. Keep all of her head, feet, and her device well inside the frame and make her fill the canvas. A single bold, clearly readable silhouette for a very small 100px-tall sticker. Keep the red-orange ponytail flying to the left, oversize round black glasses, cream and red striped shirt, dark blue jeans, red shoes, chunky dark ink outlines and an ivory die-cut border just like the reference.

- [Browser chat](content/assets/verca-chat.webp) · Use her top pose. She is focused, typing on a silver laptop on her lap, marked with a large white speech bubble icon. Just her and the laptop.
- [Coding agent](content/assets/verca-code.webp) · Use her middle pose. She is excited and leaning back, hair flying, holding an open navy laptop with a bold white >_ icon. A tiny cute robot buddy with antenna is peeking over her left shoulder.
- [Phone](content/assets/verca-phone.webp) · Use her bottom pose. She is laughing and reclining as she slides, holding up a small smartphone and waving her other arm. No laptop or robots.

</details>
