# AI in Practice cover thumbnails

| Issue | Approved cover | Visual approach |
| --- | --- | --- |
| 00 · Map the connections | [conceptual-atlas.png](images/conceptual-atlas.png) | A single five-node illustration with a short headline and ample white space. |
| 01 · Better thinking, better prompting | [problem-solving.png](images/problem-solving.png) | A four-step workflow from problem to strategy, prompt and reflection. |
| 02 · Beyond the basic prompt | [flipcards.png](images/flipcards.png) | A split layout pairs the headline with a visual toolkit of prompt components. |
| 03 · Giving AI the right knowledge | [rag-compare.png](images/rag-compare.png) | A comparison gives model knowledge, web search and RAG distinct illustrations. |
| 04 · Making interactive learning accessible | [model-matching.png](images/model-matching.png) | Three panels illustrate mouse drag and drop, Tab and Enter controls, and feedback. |
| 05 · Building AI fluency, one concept at a time | [ai-concepts.png](images/ai-concepts.png) | A staggered path links prior knowledge, learning needs, and teaching. |
| 06 · The Reflective Brain: Knowing What You Know | [reflective-brain.png](images/reflective-brain.png) | A profile and feedback loop show monitoring, evaluating, and adjusting. |

## Visual style

Use a 1672 × 941 landscape canvas with a light background, a small uppercase AI IN PRACTICE masthead, a prominent dark headline and a short subtitle. Use high-contrast type, simple iconography and restrained accents. For an archive tile, start with one focal illustration and omit the subtitle when the headline carries the idea. Keep the headline legible at homepage tile size and leave room around the edges for cropping.

Choose a composition that fits the teaching idea. A sequence can show a workflow, a toolkit can organize components and a comparison can make distinctions visible. Vary the layout across issues while keeping the masthead and type hierarchy consistent. Draw from the article and its artifact so each label and illustration represents a feature readers can find or an idea the article explains.

## Production workflow

1. Read the article and inspect its artifact. Identify one teaching idea and choose a composition using the approved covers above as references.
2. Draft the artwork and review it at full size and in a homepage tile. Check spelling, contrast, small text, cropping and whether the illustration accurately represents the artifact. Get editorial approval before replacing the existing cover.
3. Export the approved artwork as a PNG at 1672 × 941. Save it under `images/` using the primary resource slug in `build.py`. If approval came as WebP, convert the file to PNG while preserving the artwork and dimensions.
4. Add the resource slug to `image_ext()` in `build.py` and provide concise alt text that describes the illustration. Confirm the source, alt text and dimensions in the homepage cards and issue catalog, archive, article and neighboring issue navigation.
5. Run `python3 build.py` in a disposable copy and review the output before bringing changes into the working tree. The build rewrites static files and selects the homepage lead using the current Chicago date. For a cover-only update, apply the generated image attributes to the existing pages and keep publication dates, layout and unrelated content intact.
6. Commit the PNG, builder change and HTML updates together in this repository. After GitHub Pages deploys, confirm that the live pages reference the new image and that the live PNG matches the approved export.
