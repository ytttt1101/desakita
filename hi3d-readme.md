# CultureMY: Desa Kita

Explore a fictional Malaysian heritage fair. Use WASD or the arrow keys to walk, drag left or right to turn the camera or up and down to tilt it, and press E near a host. On touch screens, hold the on-screen arrows and drag the view with one finger. The village trail buttons offer shortcuts to each location. Walking speed is 2.8 world units per second, with the step cycle following distance traveled.

You start at the Desa Kita entrance. Follow the central road and bridge to the performance stage. All four houses face the road. Look for the floating **My house** label on the entrance side, opposite the Malay house and its stalls. The Indian and Chinese houses are across the river. Two reserved stalls have empty counters for future exhibits. Open **Village map** for your live position, or use the home button to return to the gate. World positions are in `src/world/hi3d-village-layout.mjs`.

Beside **My house**, hens and chicks roam the yard. The small **kebun** on its right has leafy greens, chilli plants and scallions.

Follow the brick-paved walk through the tiled entrance. On the southern riverbank, the timber shelter and walkable **Pangkalan** landing overlook two wooden boats. Paths at the edges lead to **Dapur Dodol** in the Malay section, the **Kopitiam** in the Chinese section, and **Gerai Tosai** in the Indian section. A parked bicycle sits on the outer lane beyond My house. The expanded Lion Dance stage has room for a drum, gong and cymbals; the new props are scenery, not new passport activities.

Use **Your avatar** to switch between the two illustrated characters. In **My house**, click the 3D closet or use the **Closet** button or <kbd>E</kbd>. Select a numbered outfit to see it fitted to your avatar and read about the garment. Select **Wear this outfit** to equip it, or pick **Original Outfit** to go back. Looks 1, 2, 4 and 5 fit the female avatar; 3, 6, 7 and 8 fit the male avatar. Each avatar's outfit and the active avatar are saved separately in this browser when storage is available. Changing clothes does not reset your location or passport.

Both default avatars have skeletal idle and walk cycles. The walk follows actual movement, so pushing against a wall or releasing the controls blends back to idle. The village hosts use three illustrated character designs matched to their existing workshop and market locations.

Select a cultural object or its diamond label to inspect its 3D model. Drag the model or use its arrow keys to rotate it. Follow the activity button to paint a batik motif, decorate and launch a wau, play a simplified round of congkak, or trace a kolam. The four activity stamps are saved to this browser and site origin when storage is available. There is no account, database, or multiplayer.

## Run locally

Serve this project directory using any static HTTP server, then open `hi3d-index.html` from that server. For example, run `python -m http.server 8000` from the project root and open `http://localhost:8000/hi3d-index.html`. Opening the file directly from disk may block the JavaScript modules.

The project needs a WebGL-capable browser for 3D. The village, exhibits, and workshop code are bundled locally. Cultural reference links are optional and require internet access. Detail panels load their photo-based Hi3D models on demand; the walkable village uses smaller versions at the corresponding stalls and workshops. These are interpretations, not scans or exact reproductions. Three.js r170, its matching glTF loader modules, and their license are in `vendor/`.

For team development, run `node --test` from this directory with Node.js 24; no package install or build is needed. Start with the [project architecture and contribution guide](hi3d-architecture.md) and the [3D asset plan](hi3d-asset-plan.md). To put the source on GitHub, use the contents of this directory as the repository root, including `.github/`. Do not commit the enclosing workspace or its temporary files. CI is included but is not a deployment configuration.
