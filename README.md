# Visual Website Studio

A lightweight, section-based visual website editor built with HTML, CSS and native JavaScript ES modules. Designed for static hosting, including GitHub Pages.

## Run locally
Serve this directory with any static file server, for example:
`python3 -m http.server 8000`, then open http://localhost:8000.

## Deploy with GitHub Pages
1. Open repository Settings → Pages.
2. Choose Deploy from a branch.
3. Select `main` and `/(root)`, then save.
4. Wait for the deployment check to finish.

## Included
- Hero, text, feature grid, image placeholder and footer sections
- Section selection, property editing, drag-to-reorder and deletion
- Image URL or local image upload (up to 1.2 MB)
- Per-section text alignment and vertical spacing controls
- Keyboard shortcuts: Ctrl/Cmd + Z and Ctrl/Cmd + Shift + Z
- Desktop, tablet and mobile canvas widths
- Undo/redo history
- Local browser persistence
- HTML/CSS export

## Current scope
This is the first working foundation, not yet a full freeform design platform. It currently has no multi-page routing, asset library/image upload, drag-and-drop positioning, cloud projects, accounts or collaboration. Project data is stored in the current browser only.
