# Namlo: Road to Everest

A 2D platformer set across Nepal, named after the head strap porters use to carry a doko basket. World 1 is Pokhara, World 2 is Chitwan. Each world opens when the one before it is finished. Plain JavaScript modules on a canvas, no build step and no game library.

**Play it:** https://sujanchhetri.github.io/namlo-road-to-everest/

## Run it

Modules need a local server, so opening the file directly will not work:

    cd src && python3 -m http.server 8000

## Layout

    src/
      index.html
      fonts/             bundled, so the game works offline
      css/style.css
      js/
        main.js          game flow and loop
        config.js        movement values and helpers
        state.js         the one shared game state
        save.js          best times and which worlds are open
        world.js         turns level data into live objects
        player.js        movement, hook, collisions, pickups
        foes.js          monkeys, buffalo, boar, crocodiles, fruit, rocks
        boss.js          boss fights: gates, contact, stomps, shockwaves
        bosses/          each boss's own moves
        effects.js       particles and labels
        input.js         keyboard and touch
        audio.js         sound effects and music
        ui.js            HUD, panels and the world map
        levels/          level data only, in tiles; index.js sets the world order
        draw/            canvas, scene, scenery, jungle, flag, hero, foes, boss, plus backdrops/ and bosses/

## Common changes

- Game feel: `MOVE` in `js/config.js`
- New world: copy a file in `js/levels/`, add it to `js/levels/index.js`, and set its colours in `look`. A new backdrop goes in `js/draw/backdrops/` and is registered in `js/draw/scene.js`. Boats, rings, bridge, rockfall and boss are all optional.
- New enemy: add behaviour to `brains` in `js/foes.js`, a size in `js/world.js` and a drawing in `js/draw/foes.js`
- Boss: place, name and hits are `boss` in the level file. Its moves go in `js/bosses/` (registered in `js/boss.js`) and its drawing in `js/draw/bosses/` (registered in `js/draw/boss.js`).

## Hosting

Every push to `main` that changes `src/` deploys to GitHub Pages through `.github/workflows/pages.yml`.

## Desktop and mobile apps

`src-tauri/` wraps the same `src/` with Tauri 2, so the website and the apps share one codebase.
`.github/workflows/apps.yml` builds them when `src-tauri/` changes, when started by hand from the Actions tab, or on a `v*` tag:

| Platform | File |
| --- | --- |
| Windows | `.exe` installer |
| macOS (Intel and Apple Silicon) | `.dmg` |
| Linux | `.AppImage`, `.deb` |
| Android | `.apk` |

Each run keeps its files under Artifacts. A `v*` tag also puts them in a draft release. Set the version in `src-tauri/tauri.conf.json`.

Nothing is signed with a paid certificate, so Windows and macOS warn on first open. The APK is signed with a throwaway key unless the secrets `ANDROID_KEYSTORE` (base64 of a keystore with alias `namlo`) and `ANDROID_KEYSTORE_PASSWORD` are set. Without them, uninstall the old APK before installing a newer one.

To run the desktop app locally you need Rust, Node and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/):

    npm install
    npm run dev

Icons come from `src-tauri/app-icon.png`: `npx tauri icon src-tauri/app-icon.png`.
