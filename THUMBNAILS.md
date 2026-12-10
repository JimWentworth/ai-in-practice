# AI in Practice cover thumbnails

| Issue | Approved cover | Visual approach |
| --- | --- | --- |
| 00 · Map the connections | [conceptual-atlas.png](images/conceptual-atlas.png) | A five-node illustration labels two concepts and leaves the rest of the map open. |
| 01 · Better thinking, better prompting | [problem-solving.png](images/problem-solving.png) | A four-step workflow from problem to strategy, prompt and reflection. |
| 02 · Beyond the basic prompt | [flipcards.png](images/flipcards.png) | A split layout pairs the headline with a visual toolkit of prompt components. |
| 03 · Giving AI the right knowledge | [rag-compare.png](images/rag-compare.png) | A comparison gives model knowledge, web search and RAG distinct illustrations. |
| 04 · Making interactive learning accessible | [model-matching.png](images/model-matching.png) | Three panels illustrate mouse drag and drop, Tab and Enter controls, and feedback. |
| 05 · Building AI fluency, one concept at a time | [ai-concepts.png](images/ai-concepts.png) | A staggered path links prior knowledge, learning needs, and teaching. |
| 06 · The Reflective Brain: Knowing What You Know | [reflective-brain.png](images/reflective-brain.png) | A profile and feedback loop show monitoring, evaluating, and adjusting. |

## Visual style

| Element | Standard |
| --- | --- |
| Canvas | 1672 × 941 landscape PNG with a white or near-white background. Leave generous margins for tile crops. |
| Masthead | Set `AI IN PRACTICE` in small, widely spaced uppercase navy type. Anchor it at the upper-left edge, roughly 70 px from the left and 40 px from the top at full size. Place a short orange rule directly beneath it. Use Issue 04 as the placement reference. |
| Headline | Use a large, bold navy sans serif. Keep it short enough to read in an archive tile. Add a subtitle only when it gives readers information the headline cannot carry. |
| Illustration | Start with one focal graphic, using simple shapes and a restrained blue and orange palette. Let the subject dictate the composition. Use a sequence for a workflow, a comparison for distinctions, or connected nodes for relationships. |
| Labels | Start with zero to three short labels. Keep only words that help explain the central idea. Leave copy that needs close reading in the article. |
| Final review | Check the spelling and masthead placement at full size, then review the cover beside neighboring tiles in the actual archive grid. Check headline readability, contrast, and cropping. |

## Reusable generation brief

Use Issue 04 as the masthead reference and Issue 00 as the reference for illustration density. Supply the exact headline and approved labels when generating a new cover.

> Create a 1672 × 941 editorial cover for AI in Practice. Match the upper-left masthead and orange rule in the reference. Use a near-white background, a bold navy headline, and one simple focal illustration of [teaching idea]. Render the headline exactly as “[headline]”. Use only these graphic labels, if any: [labels]. Leave generous white space. Check the composition at archive tile size.

## Production workflow

1. Read the article and inspect its artifact. Identify one teaching idea and choose a composition using the approved covers above as references.
2. Draft the artwork and review it at full size and alongside other archive tiles. Check spelling, contrast, small text, cropping and whether the illustration accurately represents the artifact. Get editorial approval before replacing the existing cover.
3. Export the approved artwork as a PNG at 1672 × 941. Save it under `images/` using the primary resource slug in `build.py`. If approval came as WebP, convert the file to PNG while preserving the artwork and dimensions.
4. Add the resource slug to `image_ext()` in `build.py` and provide concise alt text that describes the illustration. Confirm the source, alt text and dimensions in the homepage cards and issue catalog, archive, article and neighboring issue navigation.
5. Run `python3 build.py` in a disposable copy and review the output before bringing changes into the working tree. The build rewrites static files and selects the homepage lead using the current Chicago date. For a cover-only update, apply the generated image attributes to the existing pages and keep publication dates, layout and unrelated content intact.
6. Commit the PNG, builder change and HTML updates together in this repository. After GitHub Pages deploys, confirm that the live pages reference the new image and that the live PNG matches the approved export.
