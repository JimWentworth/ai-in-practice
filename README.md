# AI in Practice

A weekly field guide by Jim Wentworth for educators who want to explore, adapt, and build with AI. Each issue connects a teaching idea with a resource readers can try and notes on how it was built.

[Live site](https://jimwentworth.github.io/ai-in-practice/index.html) · [Cover style and production workflow](THUMBNAILS.md)

## Start here

Clone this repository, check out the latest `main`, and serve it locally with Python 3.9 or later. The build uses the standard library and the America/Chicago time zone, so the system needs that time zone data available.

```sh
git clone https://github.com/JimWentworth/ai-in-practice.git
cd ai-in-practice
python3 -m http.server 8000
```

Open [the local homepage](http://localhost:8000/index.html). The checked-in HTML is ready to preview. Run `python3 build.py` in a disposable checkout to test generator changes before applying them to the publishing branch. Review the diff because the build rewrites pages, CSS, scripts, and generated SVGs. The checked-in pages also contain editorial edits that a full rebuild can overwrite.

## Where to make changes

| Path | Purpose |
| --- | --- |
| [build.py](build.py) | Issue metadata and copy, resource and build notes, templates, cover selection, and static site generation |
| [index.html](index.html) and [issue-schedule.js](issue-schedule.js) | Latest issue, upcoming previews, and previous issues, based on the issue catalog embedded in the homepage |
| [archive.html](archive.html) and [posts/](posts/) | Searchable archive, individual issues, and previous/next navigation |
| [style.css](style.css) and [appearance.js](appearance.js) | Layout and appearance options |
| [images/](images/) and [THUMBNAILS.md](THUMBNAILS.md) | Cover assets and guidance for creating, approving, and publishing new art |

## Prepare the next issue

1. Choose the next unused issue number and a Thursday publication date. Add the issue metadata and article copy to the posts list in `build.py`. Add its resource record, source URL, and build notes. Label reconstructed prompts as such. Update archive topic options if introducing a new topic.
2. Check the artifact and its source links. Prepare the cover using the approved examples in [THUMBNAILS.md](THUMBNAILS.md). Get approval before replacing a cover.
3. Build in a disposable checkout and preview the issue, homepage, archive filters, and neighboring issue navigation. Review the generated changes against `main` and preserve existing editorial fixes when applying the intended updates.
4. Commit the intended HTML, generator changes, and approved assets together on `main`. Check the Pages deployment in [GitHub Actions](https://github.com/JimWentworth/ai-in-practice/actions), then open the live homepage, archive, and issue. For cover updates, verify the live image URL and check the thumbnail in the homepage and neighboring issues.

The homepage promotes a prepared issue on its scheduled date using America/Chicago time. JavaScript updates the view when the page loads, so promotion does not require a new deployment that Thursday. The static homepage also has a build-date fallback. Upcoming issue pages, archive entries, and preview links are publicly accessible as soon as deployed. Keep material that needs to stay private out of the published branch.

## Handoff as of December 10, 2026

| Issue | Date | Cover status |
| --- | --- | --- |
| 04 · Making interactive learning accessible | December 17 | Approved PNG deployed |
| 05 · Building AI fluency, one concept at a time | December 24 | Draft generated for review. The site currently uses the SVG. |
| 06 · The Reflective Brain: Knowing What You Know | December 31 | Draft generated for review. The site currently uses the SVG. |

After approval, follow the cover workflow for Issues 05 and 06 using the resource slugs `ai-concepts` and `reflective-brain`.
