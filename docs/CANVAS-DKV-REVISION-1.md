# Canvas & DKV Revision 1

## User feedback addressed
The previous starter looked too plain and the canvas interaction felt like a form-based editor rather than a visual design surface.

## Implemented
- Replaced the default starter for newly created projects with an art-directed Nara Studio editorial homepage.
- Applied a restrained warm-neutral palette, serif display typography, typographic hierarchy, asymmetric hero composition, clear CTA, editorial content spacing, numbered feature columns and restrained footer treatment.
- Added a selected-object canvas frame and direct manipulation controls.
- Added a MOVE grip to drag the selected object within the canvas.
- Added right-edge, bottom-edge and corner handles to resize selected object width and minimum height.
- Persisted object width, minimum height and X/Y offsets in the project data.
- Added inspector width control and eyebrow/label editing for Hero and Text sections.
- Preserved the existing section reorder workflow and existing saved projects.

## Technical validation
- JavaScript syntax checks passed for main.js, renderer.js, store.js, blocks.js and components.js.
- Renderer smoke test confirms selected objects render MOVE and resize handles, width sizing, offsets and hero content.
- Starter-data smoke test confirms the new starter has Hero, Text, Features and Footer sections.
- Browser pointer interaction, touch interaction, Safari/iPad, and export visual fidelity have not yet been tested in a real browser.

## Important behavior
The improved starter is used for newly created projects. Existing projects are not overwritten automatically so that user content is not destroyed. Existing saved sections can use the new direct canvas controls after opening and selecting them.

## Remaining work
1. Test mouse and touch drag/resize in real browsers.
2. Add better snapping, alignment guides and grid overlays.
3. Add richer template choices and a reusable design system.
4. Add controls for typography, layout variants and responsive breakpoints.
5. Validate export fidelity for all updated visual styles.
