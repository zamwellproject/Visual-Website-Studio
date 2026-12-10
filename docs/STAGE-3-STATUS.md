# Stage 3 — Project & Page Management

## Implemented
- A browser-local workspace can contain multiple projects.
- Create a project, duplicate the active project, switch projects, rename a project, and delete a project (while retaining at least one).
- Each project contains pages with independent section collections.
- Add, rename, duplicate, delete and switch pages.
- Page names receive unique URL-friendly slugs within the project.
- Existing single-page data stored under the previous v1 key is migrated in memory into a Home page.
- Undo/redo history covers page and project content changes within the active project session.
- Export downloads the currently selected page as HTML and its stylesheet.

## Validation status
- Source was committed to the main branch.
- Static syntax checks passed for main.js, store.js, renderer.js, exporter.js, components.js and blocks.js.
- No real browser interaction, mobile Safari, cross-browser, or GitHub Pages deployment test has been completed in this stage.

## Known limitations
- Projects remain local to one browser profile; no cloud account or synchronization.
- Export is one page at a time; a complete multi-page ZIP with cross-page links and shared asset packaging is not implemented.
- Page navigation is currently an editor-level page switcher, not a generated website navigation menu.
- There is no dedicated asset library; image data remains attached to the relevant section.

## Acceptance criteria still outstanding
1. Test legacy project migration with a real browser storage profile.
2. Test create/duplicate/rename/delete flows for projects and pages.
3. Verify undo/redo across edits and page switching.
4. Verify exported page files open correctly when hosted.
5. Test desktop and narrow/mobile layouts.
