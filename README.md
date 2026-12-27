<div align="center">

<picture><source media="(prefers-color-scheme: dark)" srcset="logo/logo-for-dark.svg"><img src="logo/logo-for-light.svg" alt="Selmora Screens" width="420"></picture>

**Build your desktop, part by part.**

A library of bars, widgets, colours and whole setups for [Selmora OS](https://github.com/supritborkar16/selmora-os). Try them live in the browser, put your own desktop together, and copy it as a setup code.

[![Open the site](https://img.shields.io/badge/open-the_site-f4b2ab?style=for-the-badge)](https://supritborkar16.github.io/selmora-screens/)
![No framework](https://img.shields.io/badge/built_with-plain_HTML,_CSS,_JS-2b5f75?style=for-the-badge)
![MIT license](https://img.shields.io/badge/license-MIT-f4c84e?style=for-the-badge)

<a href="https://supritborkar16.github.io/selmora-screens/"><img src="docs/home.webp" alt="The library: setups and bars in the middle, your own desktop on the right" width="100%"></a>

[Setups](#15-setups-to-start-from) · [Parts](#285-parts-all-live) · [What works](#what-works-today) · [Run it](#run-it) · [How it works](#how-it-works)

</div>

## 15 setups to start from

Each one is a real desktop running in the page, not a picture. Click it and press <kbd>Space</kbd> to search, <kbd>E</kbd> to edit, or <kbd>1</kbd> to <kbd>5</kbd> to switch desktops.

<img src="docs/setup.webp" alt="The Night island setup running on its own page" width="100%">

<table>
<tr>
<td width="50%"><img src="docs/blossom.webp" alt="Blossom setup"><br><b>Blossom</b>: a tall clock, soft cards and falling petals</td>
<td width="50%"><img src="docs/angular.webp" alt="Angular setup"><br><b>Angular</b>: slanted bars, sharp corners and strong colour</td>
</tr>
<tr>
<td><img src="docs/paper.webp" alt="Paper setup"><br><b>Paper</b>: ink on white, with the time in words</td>
<td><img src="docs/mist.webp" alt="Mist setup"><br><b>Mist</b>: round shapes, a flower clock and springy motion</td>
</tr>
<tr>
<td><img src="docs/terminal.webp" alt="Terminal setup"><br><b>Terminal</b>: one font, thin borders, no wasted space</td>
<td><img src="docs/zen.webp" alt="Zen setup"><br><b>Zen</b>: snow, one thin clock and nothing else</td>
</tr>
</table>

**Night island** is the one running above.

### Material setups

Eight setups made of soft cards that take their colour from the wallpaper.

<table>
<tr>
<td width="50%"><img src="docs/arch.webp" alt="Arch setup"><br><b>Arch</b>: cards down both sides and an arched picture</td>
<td width="50%"><img src="docs/clockwork.webp" alt="Clockwork setup"><br><b>Clockwork</b>: one big cookie clock and a lot of quiet</td>
</tr>
<tr>
<td><img src="docs/window.webp" alt="Picture window setup"><br><b>Picture window</b>: your wallpaper cut into a flower</td>
<td><img src="docs/duskdesk.webp" alt="Dusk desk setup"><br><b>Dusk desk</b>: one block of cards beside a bar on the left</td>
</tr>
<tr>
<td><img src="docs/ember.webp" alt="Ember setup"><br><b>Ember</b>: red cards, rising embers and a dock below</td>
<td><img src="docs/graphite.webp" alt="Graphite setup"><br><b>Graphite</b>: grey cards around the edges</td>
</tr>
<tr>
<td><img src="docs/lowrow.webp" alt="Low row setup"><br><b>Low row</b>: everything in one row at the bottom</td>
<td><img src="docs/nightshift.webp" alt="Night shift setup"><br><b>Night shift</b>: cards in the corners and four small clocks</td>
</tr>
</table>

Their look comes from [unix.s's Material 3 video](https://www.youtube.com/watch?v=fcK0vem1RtI) and [end4-pC](https://github.com/pctrade/end4-pC) by pctrade. The code here was written from scratch.

## 285 parts, all live

Press **Use** on any part and your desktop on the right changes at once. The page takes its colours from your desktop too, and so does the logo.

<table>
<tr>
<td width="50%"><img src="docs/bars.webp" alt="The bar maker"><br><b>54 bars</b>, or make your own by dragging blocks</td>
<td width="50%"><img src="docs/widgets.webp" alt="Widgets"><br><b>88 widgets</b> that work: clocks, music, system, notes</td>
</tr>
<tr>
<td><img src="docs/colours.webp" alt="Colours"><br><b>24 colour sets</b>, from one colour or from your wallpaper</td>
<td><img src="docs/locks.webp" alt="Lock screens"><br><b>9 lock screens</b></td>
</tr>
</table>

There are also wallpapers, windows, falling effects, type, shapes, motion, and search and panel styles.

## What works today

| Part | State |
| --- | --- |
| Trying setups and parts live | ✅ Works |
| Building your own desktop, with Arrange and Undo | ✅ Works. It is remembered in your browser |
| Copying a setup code, or downloading it as a file | ✅ Works |
| Checking a setup code before it is used | ✅ Works. Broken, oversized or unsafe codes are refused or repaired |
| Pasting a code into Selmora, trying it, then keeping it or going back | ✅ Works in the desktop in this repository. Not added to Selmora OS yet |
| Upvotes and sharing your own setup | Not built yet |
| Phones | You can browse and copy. Using a desktop needs a computer |

## Run it

You need [Node.js](https://nodejs.org). There is nothing to install.

| To do this | Run in this folder |
| --- | --- |
| Add the free wallpapers, once | `node free-walls.mjs` |
| Build the site into `out/` | `node build.mjs` |
| Open it at http://localhost:4175 | `node serve.mjs` |
| Take the setup pictures, then build again | `node shots.mjs` |

`shots.mjs` and the Chrome tests need Google Chrome, and `serve.mjs` running.

<details>
<summary><b>Tests</b></summary>

<br>

| Test | Run |
| --- | --- |
| Setup codes and the safety check | `node --test test/setup.mjs` |
| The setup page, in real Chrome | `node test/page.mjs` |
| The library, in real Chrome | `node test/library.mjs` |
| Pasting, trying and keeping setups, in real Chrome | `node test/paste.mjs`. It needs no `serve.mjs` |

</details>

<details>
<summary><b>Use your own wallpapers</b></summary>

<br>

Put pictures in `desktop/walls/` and list them in `desktop/engine/walls.js`, in the same form as `free/walls.js`. Git ignores both, so your pictures stay on your PC.

Only publish pictures you have the right to share. A site built with your own wallpapers has them in `out/`.

</details>

## How it works

```mermaid
flowchart LR
    A["desktop/<br/>the Selmora desktop"] --> C["build.mjs"]
    B["pages/<br/>the site"] --> C
    W["free/<br/>wallpapers"] --> C
    C --> D["out/<br/>the finished site"]
    D --> E["Your desktop<br/>in a sandboxed frame"]
    E --> F["Setup code<br/>selmora1.…"]
```

- **It is the real desktop.** The site runs the same code as Selmora OS, so what you try is what you get.
- **Setups run in a sandbox.** They cannot reach the page around them or your saved data.
- **A setup code holds only the look.** Your name, notes, dock apps, sound settings and custom CSS are left out.

| Folder | Holds |
| --- | --- |
| `pages/` | The site. `catalog.js` lists the parts, `data.js` keeps setups and saves |
| `desktop/` | The Selmora desktop the site runs, with the new parts in `engine/more.js` |
| `setups/` | `built-in.json` describes the built-in setups. `material.mjs` holds eight setups after [unix.s's Material 3 video](https://www.youtube.com/watch?v=fcK0vem1RtI) and [end4-pC](https://github.com/pctrade/end4-pC). Only the look is shared, not the code |
| `free/` | 25 free wallpapers and `draw.py`, the script that draws them |
| `logo/` | The logo, for dark and light backgrounds, and the mark alone |
| `test/` | The tests |
| `old/` | The first sample |
| `PLAN.md` | The plan. It uses the earlier name, Selmora Setups |

`desktop/` has changes that Selmora OS does not have yet. They are in `desktop/for-selmora-os.patch`. From the Selmora OS folder: `git apply --directory="OS sample" <patch>`.

## License

[MIT](LICENSE), including the free wallpapers. The Barlow font in `fonts/` has its own license, the [SIL Open Font License](fonts/OFL.txt).
