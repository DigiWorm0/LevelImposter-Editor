# Repository guide

## Project overview

LevelImposter Editor is a browser-based map editor for the LevelImposter Among Us mod. It is a client-side React/TypeScript application built with Vite. The editor creates and edits map documents, renders them on a zoomable canvas, manages map assets, and imports/exports the game's map formats. Firebase is used for account and published-map features.

## Main technologies

- React 19 and TypeScript (`strict: true`)
- Vite 7; path aliases are configured in `tsconfig.json` and `vite-tsconfig-paths`
- Jotai for editor state
- PixiJS 8 and `@pixi/react` for the map canvas
- MUI for UI components and theming
- Firebase Auth, Firestore, and Storage for cloud features
- i18next/react-i18next for localization

## Source layout

- `src/index.tsx` — browser entry point; initializes localization and mounts `App`.
- `src/rendering/screens/` — main editor shell, top bar, sidebars, canvas, and bottom bar.
- `src/rendering/overlays/` — editor chrome and embed-mode overlays.
- `src/rendering/canvas2/` — Pixi canvas, viewport, map-element rendering, overlays, and pointer interaction.
- `src/rendering/modals/`, `properties/`, `scenegraph/`, and `timeline/` — editor dialogs and editing panels.
- `src/editor/document/` — editor-only map document, element/scene operations, and document state.
- `src/editor/history/` — command execution and undo/redo history.
- `src/editor/fileio/` — import/export, format detection, serialization, deserialization, migrations, and downloads.
- `src/editor/assets/` — uploaded map assets and image/audio/DDS processing.
- `src/editor/firebase/` — Firebase setup, user maps, publishing, and map lookup/import.
- `src/editor/animators/` and `src/editor/spriteAnim/` — timeline animation and sprite-animation editing.
- `src/editor/settings/`, `selection/`, `hotkeys/`, `clipboard/`, and `viewport/` — editor state and interactions.
- `src/map-format/` — serialized LevelImposter map-format interfaces and version (`MAP_FORMAT_VER`).
- `src/db/` — Among Us element/task/trigger catalogs, labels, and editor defaults.
- `src/shared/` — shared Jotai store, types, math, and small utilities.
- `public/sprites/` — built-in catalog sprites and thumbnails used by the editor.

Prefer extending the existing feature area rather than putting editor logic in UI components. Many property panels are specific to one map-element type; the catalog/defaults, element model, renderer, and corresponding panel may all be relevant when adding an element capability.

## State and document flow

- The editable `MapDocument` is editor state, while `LIMap` is the interchange/export representation. Conversion lives in `src/editor/fileio/serialization/convertDocumentToMap.ts` and `src/editor/fileio/deserialization/convertMapToDocument.ts`.
- Elements are keyed by GUID in the document and retain parent/child relationships; scenes contain their own ordered child IDs. Map-format data represents elements as an array.
- Jotai atoms are generally accessed through the shared default store (`src/shared/store.ts`) and React hooks. There is no app-level custom Jotai `Provider`; avoid introducing a separate store without checking all existing state access.
- Change document data through commands in `src/editor/document/` and `executeCommand`/`executeCommands` in `src/editor/history/`. These use Immer patches to keep undo/redo in sync. Batch related changes when they should undo as one action.
- Asset blobs are separate from the serializable document and are managed through `allAssetsAtom` in `src/editor/assets/assetsStore.ts`; serialization/deserialization also handles embedded assets.
- Map format changes should update the relevant `src/map-format/` type/version and migration logic in `src/editor/fileio/deserialization/migrations/`. Preserve compatibility with legacy JSON, LIM, signed LIM2, and compressed LIM ZIP inputs.

## Development and checks

The package manager is Yarn Classic (`packageManager` pins Yarn 1.22.22); the README also documents npm commands.

- `yarn start` or `npm start` — run the Vite development server.
- `yarn build` or `npm run build` — run TypeScript checking and create the Vite production build (`dist/`).
- `yarn serve` or `npm run serve` — preview the built site.
- `.github/workflows/gh-pages.yml` builds and deploys `dist/` on pushes to `master` (or manual dispatch).
- The package `deploy` script instead calls `gh-pages -d build` after `predeploy` builds with Vite. Vite's configured/default output is `dist/`, so this script and the workflow target different directories; verify the intended output before changing or running the manual deploy script. Only deploy when explicitly requested.

There is no test script in `package.json`, and no `*.test.*`/`*.spec.*` files were found under `src` during this analysis. The configured build is the available project-level type/build check. Vite includes an ESLint plugin; lint rules are in `eslint.config.js`.

## Conventions and cautions

- Follow nearby TypeScript/TSX style: four-space indentation, double quotes, and semicolons. ESLint config expresses these as warnings.
- Use the existing aliases: `@/` maps to `src/`, `@editor/` to `src/editor/`, and `@shared/` to `src/shared/`.
- Keep map-format migrations backward-compatible and avoid silently dropping custom assets or document relationships.
- Check `git status` and inspect existing diffs before editing. Preserve unrelated or pre-existing work; do not reset/revert it.
- Avoid editing generated output under `dist/` unless the task specifically concerns build artifacts.

## Live editor observation

The public site at `https://editor.levelimposter.net/` loaded the editor shell and its Add Object dialog during analysis. The catalog includes utility objects, tasks, decorations, rooms, and groups; some options are context-disabled. A request for `/locales/en-US/translation.json` returned 404 in that session, but the editor remained usable/rendered. Treat this as a point-in-time deployment observation, not proof of a persistent source-code defect.
