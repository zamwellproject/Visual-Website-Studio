# Stage 2 — Editor Experience

## Implemented
- Drag-and-drop section reordering on the page canvas.
- Inspector controls for section background, text color, alignment and vertical spacing.
- Image sections support an image URL or a local image upload.
- Local image uploads are limited to 1.2 MB and stored as data URLs in browser storage.
- Hero call-to-action label and destination can be edited.
- Undo and redo keyboard shortcuts: Ctrl/Cmd + Z, Ctrl/Cmd + Shift + Z, and Ctrl/Cmd + Y.
- Export includes uploaded image data and responsive image styling.
- Inspector remains available in the narrow/mobile layout.

## Validation performed
- Confirmed the updated JavaScript modules parse without syntax errors.
- Confirmed the repository updates were accepted by GitHub.

## Not yet verified
- Full interaction testing in Safari, Chrome, Firefox, iPadOS and mobile browsers.
- Real deployment through GitHub Pages.
- Browser storage behavior with multiple large images.
- Accessibility audit and exported-site visual regression testing.

## Known constraints
- Projects remain local to the browser; there is no account or cloud synchronization.
- Local image upload is intentionally limited to 1.2 MB to reduce browser storage pressure.
- The editor remains section-based; freeform positioning, multiple pages, reusable global components and a media library are not included yet.

## Next stage
Stage 3 should focus on project/page management, richer layout blocks, asset handling, and browser-level regression tests before treating the editor as production-ready.
