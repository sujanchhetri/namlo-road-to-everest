<div align="center">

<a href="https://sujanchhetri.github.io/namlo-road-to-everest/"><img src="docs/banner.jpg" alt="Namlo: Road to Everest. A porter faces the Lakhey in Durbar Square at dusk." width="100%"></a>

<h3>A 2D platformer set across Nepal</h3>

[![Play in the browser](https://img.shields.io/badge/Play_in_the_browser-c8283c?style=for-the-badge)](https://sujanchhetri.github.io/namlo-road-to-everest/)
[![Download the game](https://img.shields.io/badge/Download_the_game-3a1030?style=for-the-badge)](https://github.com/sujanchhetri/namlo-road-to-everest/releases/latest)

![JavaScript](https://img.shields.io/badge/JavaScript-no_build_step-ffb21e?style=flat-square&labelColor=3a1030)
![Canvas](https://img.shields.io/badge/Canvas-no_game_library-ffb21e?style=flat-square&labelColor=3a1030)
![Tauri 2](https://img.shields.io/badge/Tauri_2-Windows_%7C_macOS_%7C_Linux_%7C_Android-ffb21e?style=flat-square&labelColor=3a1030)

[Download](#download) · [Worlds](#worlds) · [Controls](#controls) · [Run it](#run-it) · [Layout](#layout) · [Common changes](#common-changes) · [Apps](#desktop-and-mobile-apps)

</div>

Named after the head strap porters use to carry a doko basket. Your grandfather carried loads to Everest Base Camp all his life but never stood on the summit, and he will not say why. Take his khada and the flag of Nepal there for him, and find the missing pages of his notebook on the way.

Each world is a job that pays towards the climb, and each boss teaches you a power:

| World | Job | Power |
| --- | --- | --- |
| Pokhara | Win back the pagoda's garland | Monkey leap: jump again in the air |
| Chitwan | Medicine for the watchtower | Rhino charge: dash through animals and rocks |
| Kathmandu | A mask for Indra Jatra | Lakhey's mask: takes one hit per checkpoint |
| Mustang | Rice for Lo Manthang | Snow leopard coat: glide |
| Ilam | The first tea of the season | Red panda grip: cling to walls, even wet moss |
| Everest | The khada and the flag, to the summit | None. The mountain is the test |

Everest opens when the other jobs are done and the fund reaches Rs 65,000. Your most marigolds in each world pay into it.

The **Gallery** on the world map collects 22 real places in Nepal, each with a picture and a few facts. They open as the story reaches them, and you can read the notebook again there.

Pick Easy (five hearts), Normal (three) or Hard (two, with faster animals and longer boss fights) on the title screen or the map. Best times are kept for each.

New to it? **How to play** on the title screen opens a practice village.

## Download

Get the newest version from the **[latest release](https://github.com/sujanchhetri/namlo-road-to-everest/releases/latest)**, or [play in the browser](https://sujanchhetri.github.io/namlo-road-to-everest/) with nothing to install.

| Your device | File to pick |
| --- | --- |
| Windows | ends in `.exe` |
| macOS | ends in `.dmg` |
| Linux | ends in `.AppImage`, or `.deb` for Debian and Ubuntu |
| Android | `Namlo-android.apk` |

Windows and macOS warn the first time you open it, because the apps are not signed with a paid certificate.

## Worlds

Each world opens when the one before it is finished. Your last checkpoint in each world is saved, so you can leave and carry on later. To start a world again, pause and pick Restart world. The world map keeps your best time and most marigolds.

Each of the first five worlds also hides a path that you cannot take on your first visit. Come back with a power from later on: a boulder that sounds hollow, bees that hate bare faces, a view that is worth a jump, a wind that goes higher than it needs to, and a mossy rock that only a red panda could climb.

| 1. Pokhara | 2. Chitwan |
| :---: | :---: |
| <img src="docs/pokhara.jpg" alt="Pokhara: Machhapuchhre at sunrise"> | <img src="docs/chitwan.jpg" alt="Chitwan: misty jungle and elephant grass"> |
| Lake boats, rockfalls and a hilltop pagoda | Crocodiles, wild boar and an elephant ride |
| **Boss:** Thulo Bandar | **Boss:** Gaida the rhino |

| 3. Kathmandu | 4. Mustang |
| :---: | :---: |
| <img src="docs/kathmandu.jpg" alt="Kathmandu: Durbar Square at dusk"> | <img src="docs/mustang.jpg" alt="Mustang: a snow leopard pounces from a crag below Dhaulagiri"> |
| Bouncy awnings, rooftops, tempos and a chariot on Indra Jatra night | Wind that carries your jumps, sky caves, a wire basket and the walled city of Lo Manthang |
| **Boss:** the Lakhey | **Boss:** Hiun Chituwa, the snow leopard |

| 5. Ilam | 6. Everest |
| :---: | :---: |
| <img src="docs/ilam.jpg" alt="Ilam: the porter faces a red panda in his bamboo grove at sunrise"> | <img src="docs/everest.jpg" alt="Everest: yellow tents, prayer flags and a yak at Base Camp"> |
| Tea terraces, ropeways, bent bamboo, a tea factory and the misty Sandakpur ridge | Ladders over the Khumbu Icefall, an avalanche, a night on the South Col and sunrise on the summit |
| **Boss:** Habre, the red panda | |

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Run | Arrow keys, or A and D | Left and right buttons |
| Jump, wall jump | Space, W, Z or Up | Jump |
| Hook onto a ring | Hold X, K or Shift | Hold Hook |
| Rhino charge, from Chitwan | C or L | Charge |
| Glide, from Mustang | Hold jump while falling | Hold Jump |
| Cling, from Ilam | Hold towards a wall | Hold towards a wall |
| Pause, music and effects volume | P or Esc | Pause button |

## Run it

Modules need a local server, so opening the file directly will not work:

    cd src && python3 -m http.server 8000

## Layout

    src/
      index.html
      privacy.html         the privacy policy, also linked from the title screen
      fonts/             bundled, so the game works offline
      css/               style.css, map.css for the world map, gallery.css and privacy.css
      img/               world map pictures; gallery/ and story/ hold the gallery and the notebook
      js/
        main.js          game flow and loop
        config.js        movement values and helpers
        state.js         the one shared game state
        save.js          best times and marigolds, finished worlds and saved checkpoints
        privacy.js       shows the policy's outside link as text in the apps
        store.js         reads and writes the browser's storage
        difficulty.js    the three difficulty levels
        world.js         turns level data into live objects
        player.js        movement, hook, collisions, pickups
        foes.js          monkeys, buffalo, boar, crocodiles, pigeons, tempos, blue sheep, vultures, chained dogs, yaks, leeches, pangolins, fruit, rocks
        hazards.js       icicles and the avalanche
        journey.js       the Everest fund, open worlds, levels and powers
        story.js         the words of the story panels and the notebook
        gallery.js       the places of Nepal, their facts and the gallery page
        wind.js          gusts and updrafts
        boss.js          boss fights: gates, contact, stomps, shockwaves
        bosses/          each boss's own moves
        effects.js       particles and labels
        input.js         keyboard and touch
        audio.js         sound effects, music and their remembered volumes
        ui.js            HUD and panels
        map.js           the world map: round stops, the trail and how it lights up
        levels/          level data only, in tiles; index.js sets the world order
        draw/            canvas, scene, scenery, jungle, city, mustang, ilam, blocks, everest, wind, flag, hero, figure, people, icons, foes, boss, plus backdrops/ and bosses/; nature.js paints the mountains, hills, earth and leaves once from noise

## Common changes

- Game feel: `MOVE` in `js/config.js`
- New world: copy a file in `js/levels/`, add it to `js/levels/index.js`, put its world map picture in `img/` under the level's `id` (900 x 420 `.jpg`), and set its colours in `look`. Add its place on the trail to `WIDE` and `TALL` in `js/map.js`. A new backdrop goes in `js/draw/backdrops/` and is registered in `js/draw/scene.js`. Boats, belts, awnings, rings, bridge, mists, blocks, bees, secret, rockfall, icicles, avalanche, winds and boss are all optional.
- Difficulty: `LEVELS` in `js/difficulty.js`.
- Wind: `winds` in the level file places the gusts and updrafts, and `windPush`, `windFly` and `windLift` in `js/config.js` set how strong they are.
- Hidden paths: `secret` in the level file marks the area, and `cave: true` covers it with rock until the player gets in. `blocks` are free-standing rock, crates and boulders; `SMASH` and `SLICK` in `js/world.js` list the ones that the charge breaks and the ones too smooth to climb. Only the mask gets through `bees`.
- Longer or changed worlds: raise `LAYOUT` in `js/save.js` to clear best times and checkpoints. Finished worlds, powers and marigolds are kept.
- Jobs and powers: `job` (pay and text), `power` and `people` in the level file, power names and panels in `js/story.js`, and the fund goal in `js/journey.js`. `js/levels/practice.js` is the practice village.
- Gallery: `PLACES` in `js/gallery.js`, with a 960 x 540 `.jpg` in `img/gallery/`. `camp` is the checkpoint that opens a place.
- Slow devices: `keepUp` in `js/draw/canvas.js` lowers the drawing quality when frames take too long.
- New enemy: add behaviour to `brains` in `js/foes.js`, a size in `js/world.js` and a drawing in `js/draw/foes.js`
- Boss: place, name and hits are `boss` in the level file. Its moves go in `js/bosses/` (registered in `js/boss.js`) and its drawing in `js/draw/bosses/` (registered in `js/draw/boss.js`).

## Hosting

Every push to `main` that changes `src/` deploys to GitHub Pages through `.github/workflows/pages.yml`.

## Desktop and mobile apps

`src-tauri/` wraps the same `src/` with Tauri 2, so the website and the apps share one codebase.
`.github/workflows/apps.yml` builds them when `src-tauri/` changes, or when started by hand from the Actions tab:

| Platform | File |
| --- | --- |
| Windows | `.exe` installer |
| macOS (Intel and Apple Silicon) | `.dmg` |
| Linux | `.AppImage`, `.deb` |
| Android | `.apk`, and a signed `.aab` for Google Play |

Each run keeps its files under Artifacts. The `.aab` is made only when the signing secrets below are set, and stays out of GitHub releases. Google Play steps, answers, store text and graphics are in [`store/`](store/play-console.md).

To make a release:

1. Raise the version in `src-tauri/tauri.conf.json`. Android's versionCode is worked out from it.
2. Open Actions, Build apps, Run workflow, on `main`. It puts the files in a draft release named after the version.
3. Open Releases, edit the draft and publish it. The Download link above then points to it.

Nothing is signed with a paid certificate, so Windows and macOS warn on first open. The APK is signed with a throwaway key unless the secrets `ANDROID_KEYSTORE` (base64 of a keystore with alias `namlo`) and `ANDROID_KEYSTORE_PASSWORD` are set. Without them, uninstall the old APK before installing a newer one.

To run the desktop app locally you need Rust, Node and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/):

    npm install
    npm run dev

Icons come from `src-tauri/app-icon.png`: `npx tauri icon src-tauri/app-icon.png`. They must stay RGBA or the build fails, so `.imgbotconfig` keeps image optimisers away from them.

## Credits

Made by [Sujan Chhetri](https://github.com/sujanchhetri), built with Claude.
