# Roseblox

A small JavaScript library for browser 3D games, built on Three.js and Rapier. Rosebud copies it into the 3D games that Rosie, its AI game builder, creates.

Two bundles ship:

| Bundle | Source | What it gives a game | Guide |
|---|---|---|---|
| Character controls | `src/controls.js` | Physics, collision, a walking player, third- and first-person cameras, mouse capture, pause, touch controls, NPC bodies and ray casts | [docs/CONTROLS.md](docs/CONTROLS.md) |
| RPG template | `src/rpgTemplate.js` | A complete single-player open-world RPG application: controls, dialogue, quests, combat, inventory and UI state | [docs/RPG_TEMPLATE.md](docs/RPG_TEMPLATE.md) |

With the character controls, the game owns its scene, renderer, art, UI and rules. With the RPG template, the game supplies its world, content, UI and theme; `templates/rpg/` holds the starting files.

Both are built from `src/rpg.js` ([docs/RPG.md](docs/RPG.md)) and `src/mechanics.js` ([docs/MECHANICS.md](docs/MECHANICS.md)).

## Use in a page

Run `npm run build`, then load Three.js through an importmap and import the bundle:

```html
<script type="importmap">
{"imports":{
  "three":"https://esm.sh/three@0.184.0",
  "three/":"https://esm.sh/three@0.184.0/"
}}
</script>
```

```js
import { createWorld } from './build/controls.js';
```

The bundles share the page's Three.js and load Rapier 0.20.0 from esm.sh, so the first load needs network access. They need a browser with ES modules, importmaps and WebGL2.

## Develop

```sh
npm ci
npm test
npm run build
python3 -m http.server 8893
```

Then open `/examples/controls/` or `/examples/rpg-template/`.

The browser checks need a build and a Chromium. Set `CANARY_CHROMIUM_EXECUTABLE` to its path, or leave it unset to use Playwright's own:

```sh
npm run test:controls
npm run test:rpg-ui
npm run test:rpg-combat
npm run test:rpg-interaction
npm run test:rpg-bindings
npm run test:rpg-world
npm run test:rpg-first-person
npm run test:rpg-ranged
npm run test:rpg-stalker
```

## Copy into the Rosebud backend

After a build, copy both packages into a `PlaygroundGatewayV2` checkout:

```sh
node scripts/sync-playground.mjs /path/to/PlaygroundGatewayV2
node scripts/sync-rpg-template.mjs /path/to/PlaygroundGatewayV2
```

Each writes a `manifest.json` with the source commit, whether the source had uncommitted changes, and the file hashes. New games get the new copy; existing games keep the one they were created with.

MIT. Original engine © 2025 Mike Liu. See [LICENSE](LICENSE).
