# 3D asset plan

In-world assets stay lightweight. The congkak table, lion stage, kite workshop, ketupat stall, and Lantern Market load smaller copies of their photo-based models. Detailed GLBs load only on inspection. To add a photo-based preview, put a self-contained GLB in `assets/exhibits/` and map its exhibit ID in `src/models/hi3d-photo-exhibits.mjs`. Keep the illustration as a fallback and add credit for the source reference.

| Detail preview | Visual reference | Notes |
| --- | --- | --- |
| Congkak board | Photo supplied by the project team, empty wood board (TYBG01408-1) | Added four guli in each of the fourteen small pits. The two end stores are empty for the starting arrangement. |
| Kolam | Photo supplied by the project team, multicolored floor design with a brass lamp | Photo-based reconstruction, not a measured scan. |
| Lion dance costume | Photo supplied by the project team, white fur and red scalloped body | The detailed costume also appears on the stage; stage movement animates the whole model, not a rigged head. |
| Wau bulan | Photo supplied by the project team, iStock image 493071215 | Uses the existing kite workshop and flying activity. |
| Ketupat | Photo supplied by the project team, bunch of green woven parcels | Displayed at the Malay food stall. |
| Mandarin oranges | Photo supplied by the project team, whole fruit and peeled segments | Inspectable Lantern Market display. |
| Firecracker ornament | Photo supplied by the project team, red-and-gold hanging decoration | Inert festival prop, with no ignition or effects. |

| Order | Assets | Why |
| --- | --- | --- |
| Next | Batik sample, murukku, red lantern, ang pau | Use a documented photo for each. Keep the current preview clearly labeled as illustrated until its replacement is ready. |
| Later | Standalone buildings, props and characters as needed | Replace visual meshes independently of gameplay collision. New avatars or movable performers need their own animation checks. |

## Acceptance for the first asset PR

- Record the chosen reference, permission or source attribution, and visual criteria. Keep editable source separately from the web export. Use one predictably named GLB per approved object; keep the exhibit ID and hotspot unchanged.
- Add a pinned, locally bundled glTF loader on the first integration PR. Use a relative path and a self-contained GLB with embedded textures; verify the runtime requests and visual result. Reuse the resulting loading setup for later assets. Keep the procedural working model until the replacement is verified.
- Agree on orientation, real-world scale, and origin before integrating. Test the world view and inspect panel, including mobile viewport and a cache-disabled load. Re-test the existing activity without redesigning it.
- Keep art changes as small PRs. Measure download size before deciding on file budgets or Git LFS; do not assume that every binary requires LFS. No asset generation fees are authorized by this document.
