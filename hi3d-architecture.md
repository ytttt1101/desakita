# Project architecture and team workflow

Kampung Kita is a static Three.js application built with browser-native ES modules. There is no bundler, backend, database, or account system. Exhibit models load individually when opened. The original prototype zip is a snapshot, not an input to development.

| Area | Where to work | Responsibility |
| --- | --- | --- |
| Cultural content | `src/content/` | Stops, hosts, introductions, sources and exhibit locations. One file per stop; `hi3d-trail.mjs` only composes them. |
| Exhibit artwork | `src/models/exhibits/` | One factory per 3D preview. Existing objects use procedural meshes. `hi3d-exhibit-models.mjs` maps IDs to their lazy imports. |
| 3D village | `src/world/` | Separate modules for buildings, landscape, displays, characters, camera, picking and movement. `hi3d-village.mjs` composes the scene. |
| Workshop gameplay | `src/activities/` | Each workshop has its own module. Rules such as congkak sowing can be tested without WebGL. |
| Browser UI | `src/ui/`, `src/viewer/`, `styles/` | Trail and dialog UI, the reusable 3D viewer, and styles split by page area. |
| State and input | `src/state/`, `src/input/` | Passport storage and keyboard/touch controls. Keep the passport key and exhibit IDs stable. |
| App shell | `hi3d-index.html`, `hi3d-main.mjs`, `src/app/` | Starts the scene and wires the layers together. Avoid adding exhibit rules or geometry here. |

## Module contracts

- A stop module exports `stop`, `exhibits`, and `points`. An exhibit keeps the same ID in its model registry and hotspot. Text-only changes do not require scene or app changes.
- Model modules export `buildModel()`, currently returning a fresh `THREE.Group` in local coordinates. The viewer recenters it and owns its disposal. Do not return the same mesh instance to multiple views. An imported asset route is a separate future change, not part of the current prototype.
- Workshops export a function of `(container, stamp)` and own their activity UI. A completed reward calls `stamp(exhibitId)`; only the passport module reads or writes the save. Existing workshop contributors should not have to change the app shell or another activity.
- Shared registries are short integration points. For an added exhibit, coordinate changes to the existing stop and add the model registry entry. A simple art or rules revision does not require registry edits.

## Working together on GitHub

1. Merge the modular baseline before people branch from it. Assign ownership by module (for example, culture/content, world and assets, workshops, UI). Use a short-lived feature branch and a focused pull request per change.
2. Avoid mixing format-only changes with new work. Ask the relevant owner to review the PR; add GitHub `CODEOWNERS` only after the actual reviewers or teams have been identified. Require the `Project checks` job on the default branch if your repository supports it.
3. Run `node --test` before merging. For visual or interaction changes, also open `hi3d-index.html` over local HTTP and exercise the affected exhibit or workshop. CI runs fast contract tests only; it is not a browser or deployment test.
4. Agree on one editor per binary model at a time; merge source code, not ZIP files or exported screenshots. Keep dependency versions pinned and upgrade them on dedicated PRs.

Module separation reduces shared-file edits but does not prevent conflicts if two people change the same feature or registry.
