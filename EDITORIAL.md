# Editorial workflow

Start with the [project README](README.md) for local preview and deployment. Use [THUMBNAILS.md](THUMBNAILS.md) for cover production.

## Issue structure

| Section | What to capture |
| --- | --- |
| Opening | State the teaching problem and identify the artifact. Explain what the reader can do with it. |
| Try it yourself | Link the live activity at the first step that needs it. Open example, activity, and media links in a new tab with `target="_blank"` and `rel="noopener noreferrer"`. Tell readers that the link opens in a new tab. Give readers a concrete task and something to produce, compare, or discuss. For a video, link the viewing copy where the exercise asks readers to watch it. |
| Teaching judgment | Explain where the approach can mislead or fall short and how an instructor can adapt it. Describe accessibility features separately from accessibility tests actually performed. |
| Explore the resources | Include the public artifact, relevant companion resources, and source code when available. Label the links by purpose. |
| How we built this | Record the tool, source, inputs, important implementation decisions, and how those details were verified. Identify reconstructed prompts or proposed designs clearly. If original records are available, preserve the production sequence and handoffs. |

## Before publishing

1. Compare the issue against the public artifact and any available source or production records. Check names, descriptions, and behavior. Note any claims based on catalog records or unavailable sources.
2. Open activity and media links as a reader without an editor account. An HTTP response alone does not confirm that an interactive activity runs or a video plays. Verify any alternate resource as well.
3. Preview the page and check section anchors, the activity link, cover and alt text, archive filtering, and previous/next navigation. For a back issue, keep existing issue numbers and check both adjacent pages.
4. Build in a disposable checkout, check the diff, and selectively apply the intended output. The December 10 audit found differences in generated homepage, archive, about page, CSS, and Issues 01–06. Keep the checked-in site as the publishing baseline until those differences have been reconciled. Make issue changes in both the generator and the affected checked-in pages.
5. Follow the README deployment steps and recheck the live paths after GitHub Pages publishes the commit.

## December 10, 2026 review

The repository contains seven issue pages. Issue 00 is the November 19 back issue, followed by Issues 01–06. All seven have an exercise, resources, and build notes. Local paths and article section anchors resolved during this review.

| Issue | Documentation to carry forward |
| --- | --- |
| [00 · Map the connections](posts/conceptual-atlas.html) | Example of a direct activity link in the exercise, a task centered on one relationship, and a text-based route. |
| [01 · Better thinking, better prompting](posts/problem-solving.html) | Keep the standalone activity and source links paired. Link the activity where readers start the exercise. |
| [02 · Beyond the basic prompt](posts/prompt-patterns.html) | Keep the flip cards and prompt builder distinct. Link each at its point of use. |
| [03 · Giving AI the right knowledge](posts/giving-ai-knowledge.html) | Preserve the distinction between the comparison demo and the hallucination activity. Link each where the instructions call for it. |
| [04 · Making interactive learning accessible](posts/model-matching.html) | Add the activity link where the exercise starts. Keep keyboard and feedback behavior separate from unverified touch and screen-reader behavior. |
| [05 · Building AI fluency, one concept at a time](posts/ai-concepts-for-faculty.html) | The article identifies the catalog as its evidence. The Claude artifact returned HTTP 403 during this review. Verify public access or find an authorized fallback before adding a link to the exercise. |
| [06 · The Reflective Brain](posts/reflective-brain.html) | Preserve the actual ChatGPT → PowerPoint → Google Vids workflow. Both Google links responded, but playback and anonymous access still need checking. Link the viewing copy at the point of use once verified. |
