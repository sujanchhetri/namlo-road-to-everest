# Namlo: Road to Everest

A 2D platformer set across Nepal, named after the head strap porters use to carry a doko basket. World 1 is Pokhara. Plain JavaScript modules on a canvas, no build step and no game library.

**Play it:** https://sujanchhetri.github.io/namlo-road-to-everest/

## Run it

Modules need a local server, so opening the file directly will not work:

    cd src && python3 -m http.server 8000

## Layout

    src/
      index.html
      css/style.css
      js/
        main.js          game flow and loop
        config.js        movement values and helpers
        state.js         the one shared game state
        world.js         turns level data into live objects
        player.js        movement, hook, collisions, pickups
        foes.js          monkeys, buffalo, fruit, rocks
        boss.js          boss fight: states, shockwaves, arena gates
        effects.js       particles and labels
        input.js         keyboard and touch
        audio.js         sound effects and music
        ui.js            HUD and panels
        levels/pokhara.js   level data only, in tiles
        draw/            canvas, scene, backdrop, scenery, flag, hero, foes, boss

## Common changes

- Game feel: `MOVE` in `js/config.js`
- New world: copy `js/levels/pokhara.js`, then load it in `js/main.js`. The backdrop is still Pokhara's, so a new world also needs its own in `js/draw/backdrop.js`.
- New enemy: add behaviour to `brains` in `js/foes.js`, a size in `js/world.js` and a drawing in `js/draw/foes.js`
- Boss: place, name and hits are `boss` in the level file, attacks are `states` in `js/boss.js`, the drawing is `js/draw/boss.js`. Leave `boss` out for a world without one.

## Hosting

Every push to `main` that changes `src/` deploys to GitHub Pages through `.github/workflows/pages.yml`.

## Tauri

With Rust and the Tauri 2 prerequisites installed, from this folder:

    cargo install tauri-cli --version "^2.0.0" --locked
    cargo tauri init --frontend-dist ../src

Leave the dev URL and the build commands blank, then run `cargo tauri dev`.
Fonts load from Google Fonts. Bundle them in `src/` for offline use.
