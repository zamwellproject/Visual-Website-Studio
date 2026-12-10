# Visual Website Studio

A lightweight visual website editor built with HTML, CSS and native JavaScript ES modules. Designed for static hosting, including GitHub Pages.

## Run locally
Serve this directory with any static file server, for example:
`python3 -m http.server 8000`, then open http://localhost:8000.

## Deploy with GitHub Pages
1. Open repository Settings → Pages.
2. Choose Deploy from a branch.
3. Select `main` and `/(root)`, then save.
4. Wait for the deployment check to finish.

## Included
- Multiple local projects with create, duplicate, rename and delete workflows
- Multiple pages per project with add, rename, duplicate, delete and page switching
- Automatic migration from the previous single-page project format
- Art-directed Nara Studio starter template with editorial typography, asymmetric hero composition, restrained palette and numbered feature layout
- Hero, text, feature grid, image and footer sections
- Section selection, property editing, drag-to-reorder and deletion
- Direct canvas manipulation: MOVE grip for repositioning, edge/corner handles for resizing, plus width control in the inspector
- Image URL or local image upload (up to 1.2 MB)
- Per-section text alignment, colors, vertical spacing and canvas width controls
- Keyboard shortcuts: Ctrl/Cmd + Z and Ctrl/Cmd + Shift + Z
- Desktop, tablet and mobile canvas widths
- Undo/redo history
- Local browser persistence
- HTML/CSS export for the currently selected page

## Current limitations
Projects and uploaded assets are stored in the current browser only. There is no account system, cloud sync, collaboration or shared asset library. Page navigation is managed in the editor; exported pages are currently downloaded one at a time and do not yet include a generated multi-page navigation system or ZIP package. Real browser/device testing and GitHub Pages deployment verification are still required.
