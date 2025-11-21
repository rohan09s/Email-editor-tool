## Quick Context

- **Project:** React Email Editor — a frontend-only email template editor.
- **Run dev:** `npm install` then `npm run dev` (Vite; open `http://localhost:5173`).

## Architecture (big picture)

- **UI:** React components under `src/components/` (three-pane editor: `Toolbox`, `Canvas`, `Inspector`).
- **State:** Single app state in `src/store.js` (Zustand). Central model is an ordered `blocks` array where each block is `{ id, type, data }`.
- **Rendering / Export:** `src/renderers/htmlRenderer.js` converts the `blocks` array to a full HTML email document. `useStore().exportHTML()` calls this pipeline.
- **Drag & Drop:** Uses `@hello-pangea/dnd` with wrapper components in `src/drag/` (`DragDropWrapper`, `DraggableBlock`) and the store method `reorderBlocks(fromIndex,toIndex)`.
- **Send / Integrations:** `src/utils/emailSender.js` contains a commented example using EmailJS (no backend provided). `src/components/SendEmailButton.jsx` calls `sendEmail(html)` when used.

## Data flow & key interactions

- Adding blocks: `Toolbox` invokes `useStore().addBlock(type)` which appends a block and selects it.
- Selecting blocks: `EditorBlock` calls `select(id)` (stored in `selectedId`) — `Inspector` reads `selectedId` and edits `block.data`.
- Editing: `Inspector` uses `updateBlock(id, newData)` which shallow-merges `newData` into `block.data`.
- Deleting: `EditorBlock` and store expose `deleteBlock(id)` which removes the block and clears selection if needed.
- Export: `App.jsx` calls `exportHTML()` → saves/downloads `email.html`. `exportHTML()` delegates to `src/renderers/htmlRenderer.js`.

## Project-specific conventions and patterns

- Block shape: every block is `{ id: string, type: string, data: object }`. IDs are created with `src/utils/generateId.js`.
- Allowed HTML: `block.data.text` contains HTML fragments and is intentionally rendered as raw HTML in `htmlRenderer` (the renderer escapes attributes but preserves fragment content). Be careful when sanitizing or altering text — the project currently trusts these fragments.
- Image handling: `Inspector` supports file upload via `FileReader` and writes base64 data URLs into `block.data.url`. Components and renderer accept either remote URLs or base64 data URLs.
- Merge semantics: `updateBlock` performs a shallow merge of `newData` into `data` — provide complete sub-objects if replacing nested structures.
- Reordering: Drag handlers provide indexes; call `reorderBlocks(sourceIndex, destinationIndex)` — store handles array mutation.

## Important files to inspect when working here

- `src/store.js` — central state (blocks, select/add/update/delete/reorder/export).
- `src/renderers/htmlRenderer.js` — email HTML generator (escape rules, block renderers).
- `src/components/Inspector.jsx` — editing UI, file upload flow, and property bindings.
- `src/components/EditorBlock.jsx` — visual wrapper for blocks (selection + delete UI).
- `src/components/Toolbox.jsx` — add-block shortcuts and initial block shapes.
- `src/components/Canvas.jsx` & `src/drag/*` — drag-and-drop rendering and reorder integration.
- `src/components/SendEmailButton.jsx` & `src/utils/emailSender.js` — optional email sending integration (EmailJS skeleton).

## Developer workflows & commands

- Start dev server: `npm install; npm run dev` (Vite serves on `5173` by default).
- Build (if you add it): this starter doesn't include a build script beyond Vite defaults — check `package.json` before running `npm run build`.
- No tests are present in the repo; add tests near files changed if you introduce logic.

## Things to watch out for / recommended guardrails for agents

- Do not auto-sanitize user-entered `block.data.text` without confirming intent — the renderer intentionally allows HTML fragments. If adding sanitization, validate expected UX and add tests.
- When changing the renderer API, update `useStore().exportHTML()` and `App.jsx` download flow.
- Image uploads in `Inspector` write base64 data URLs into state; that increases bundle size when persisted. Prefer remote hosting for production flows.
- `emailSender.js` is a placeholder. Do not commit secret keys — the repo expects a developer to provide `serviceId/templateId/publicKey` or replace with a backend integration.

## Quick examples (copyable)

- Export current template to HTML (runtime): `const html = useStore.getState().exportHTML()`
- Reorder blocks programmatically: `useStore.getState().reorderBlocks(2, 0)`
- Add a new text block and select it: `useStore.getState().addBlock('text')`

## When in doubt — files to open first

- `src/store.js`, `src/renderers/htmlRenderer.js`, `src/components/Inspector.jsx` — these explain the state, export, and editing surface.

---
If you want, I can: add a short `CONTRIBUTING.md` section, wire an optional `EMAILJS` example with environment variable guidance, or adjust the instructions to be more/less prescriptive. What else should I clarify or include?
