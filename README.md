<picture><source media="(prefers-color-scheme: dark)" srcset="logo/logo-for-dark.svg"><img src="logo/logo-for-light.svg" alt="Selmora Screens" width="360"></picture>

# Selmora Screens

A library of desktop parts and whole setups for [Selmora OS](https://github.com/supritborkar16/selmora-os). Try them live in the browser, build your own desktop, and copy it as a setup code.

| To do this | Run in this folder |
| --- | --- |
| Build the site | `node build.mjs` |
| Open it at http://localhost:4175 | `node serve.mjs` |
| Retake the setup pictures, then build again | `node shots.mjs` |
| Test it in Chrome | `node test/page.mjs` and `node test/library.mjs` |
| Test setup codes and the safety check | `node --test test/setup.mjs` |

Keep `serve.mjs` running for the pictures and the Chrome tests.

| Folder | Holds |
| --- | --- |
| `pages/` | The site itself. `catalog.js` lists the parts, `data.js` keeps setups and saves |
| `desktop/` | The Selmora desktop the site runs, with the new parts in `engine/more.js` |
| `logo/` | The logo, for dark and light backgrounds, and the mark alone. The site's tab icon is `pages/icon.svg` |
| `setups/` | Descriptions of the built-in setups |
| `test/` | The tests |
| `old/` | The first sample |
| `PLAN.md` | The plan as approved. It uses the earlier name, Selmora Setups, and the earlier folders |

`desktop/` is a copy of `OS sample/` from Selmora OS with changes Selmora OS does not have yet. They are in `desktop/for-selmora-os.patch`. From the Selmora OS folder: `git apply --directory="OS sample" <patch>`.

**Do not publish `out/` or `desktop/walls/`.** The wallpapers are other people's art. The public site needs a free set.
