# Selmora Setups: try, copy and share desktop setups

## Context

You want a community site where people try each other's desktop setups in the browser, copy one, and paste it into Selmora OS to change the whole desktop. It adds a layer to the customization Selmora already has.

It fits what exists. The desktop is plain HTML, CSS and JavaScript, and its look is one settings object, `S`. The site can run the real desktop, and a setup is just that object.

**Your choices**
- Community on GitHub first, then the site's own accounts.
- A free wallpaper set, plus people's own uploads with credit.
- Ask each time before a setup changes someone's shortcuts.

**My choices, tell me if any is wrong**
- Selmora setups only, not Hyprland dotfiles, because those cannot be pasted into Selmora.
- Shared setups carry no custom CSS at first. CSS from a stranger can hide or fake parts of the screen.
- Applying a setup keeps your name, notes, dock apps, sound settings and own CSS.

**Words:** a *rice* is a customized desktop, *ricing* is making one, *dotfiles* are its settings files, *keybinds* are its shortcuts. A *setup code* is our name for the text people copy.

## How a setup gets into Selmora

| Way | How it works |
| --- | --- |
| **Browse inside Selmora (main way)** | Settings > Layouts gets a "Community" part, connected to the site. Click a setup, press "Try it", and your real desktop changes. Then "Keep" or "Put mine back". |
| **Copy and paste** | "Copy" on the site, paste in Selmora. Works from any browser, chat or message. |
| **Download and load** | The same setup as a small file, for a PC without internet. |

All three use the same setup code and the same safety check. I left out an "Accept" button on the website that changes Selmora by itself: any website could then try to change your desktop, and browsing inside Selmora already gives you one click.

**Sending yours in:** "Share my setup" in Selmora copies the code or saves the file. On the site you paste or upload it, see it live, and send it.

## The two pages

**Gallery (left in your sketch):** a grid of setups with picture, name, maker and upvotes. Search, filters (dark, light, minimal, colourful), and sorting by new or most upvoted.

**Setup page (right in your sketch)**
| Box | What it holds |
| --- | --- |
| Top | The real desktop. Click it and Space opens search, E edits, 1 to 5 switch desktops. Full-screen button. |
| Copy | Copies the setup code, or downloads it as a file. If you changed something in the top box, it offers "Copy my version". |
| Options | Upvote, save, share link, start again |
| "Up to Claude" | The colours, a list of its shortcuts, what it uses (font, bars, motion), wallpaper credit, similar setups |

On a phone the top box shows a picture, because the desktop needs a keyboard and a wide screen.

## Build order

### 1. One sample, then stop for your opinion
A local gallery page with the seven built-in layouts and one working setup page. Nothing goes online. **I continue only if you like how it looks.**

### 2. Setup code and a stricter check
- New `OS sample/engine/setup.js`, shared by the desktop, the site and the GitHub check:
  - `pack(S)` makes `selmora1.` followed by the compressed settings. It leaves out name, notes, dock apps, sound settings, lock and wallpaper timers, and CSS.
  - `unpack(text)` limits the size before and after unpacking, then runs the check.
- Tighten `clean()` in `core.js`. I tested it: today it accepts an unknown bar style (which would break the desktop at every start), a bar 1,000,000,000 px thick and 5,000 widgets, and it crashes on a widget called `constructor`. Fix: allowed values for every choice, limits for every number, a limit on widgets, own-property lookups only. This also protects the existing "Load a file".

### 3. Paste or load a file in Selmora
In Settings > Layouts (`drawLayouts` in `shell.js`):
- A "Paste a setup" box and a "Load file" button. Both show a preview using the existing `mini()`, the name and maker, and a "Use its shortcuts too" switch, off at first.
- "Try it" applies it through `set()`, then asks "Keep" or "Put mine back". Your old desktop is saved first, so it returns even after a restart. "Keep" adds the setup under "Yours".
- The wallpaper downloads only from the setups site, after "Try it", and is stored through the existing `addWall`. Offline, your current wallpaper stays and a message says so.
- "Share my setup" copies a code or saves a file of your own desktop.

### 4. The site
New `site/` folder, no framework, like the rest of the project.
- `build.mjs` copies the engine from `OS sample/`, checks every `site/setups/*.json`, and writes the pages. The desktop code is never kept twice.
- `try.html` runs the engine in a sandboxed frame. A small `try.js`, loaded before `shell.js`, swaps the saved-settings `store` for one in memory, so trying a setup never touches the site's saved data.
- `data.js` is the only file that knows where setups and votes come from. Step 8 replaces that one file.
- Wallpapers: `site/walls/` with a credit and licence for each. It covers `w1`, `w2`, `w5`, `w13`, `w16`, `w17` and `w24`, which the built-in layouts need. I show you the list and sizes before downloading any. Your current wallpapers are never published.

### 5. Sharing through GitHub
- "Share yours" page: paste a code or upload a file, see it live, then a filled-in GitHub issue form opens. A person's own picture is dropped there, with its maker and licence.
- You add the label `approved`. An Action checks the code again, re-encodes the picture, takes the gallery screenshot and publishes the setup. Issue text is only ever treated as data, and only your label starts it.
- **Upvotes** are 👍 on that setup's issue. An Action refreshes the counts every few hours, so a new vote does not show at once.
- **Save** is kept in the visitor's own browser.

### 6. Go online
GitHub Pages, in the public `selmora-os` repository. I ask you before pushing, turning Pages on, or opening the first issues.

### 7. Connect Selmora to the site
- The site also publishes `setups.json`: name, maker, votes, small picture and code for each setup.
- The "Community" part in Settings > Layouts reads it when you open it, with search and sorting. "Try it" goes through step 3, so nothing skips the safety check.
- Selmora only downloads the list and pictures. It sends nothing about you. Offline, it says so and shows the last list it loaded.
- It comes after step 6 because it needs the site to be online. I build and test it against a local copy first.

### 8. Later, as its own plan: the site's own accounts
One-click upvotes, publishing on the site, and saves that follow you between devices. Setups and codes keep the same format, so nothing already shared breaks. Worth starting once people really use the site.

## Files
- **Change:** `OS sample/engine/core.js` (`clean`), `OS sample/engine/shell.js` (`drawLayouts`, `addWall`, `importS`), `OS sample/desktop.html` (load `setup.js`), `README.md`
- **New:** `OS sample/engine/setup.js`, `site/`, `.github/ISSUE_TEMPLATE/setup.yml`, `.github/workflows/`
- **Left alone:** `real.js`, `helper`, `session` and `Dockerfile`, which have uncommitted work from other chats. I work in a separate git worktree on a branch called `setups`.

## How I will test it
1. `node --test` on `pack`, `unpack` and `clean`: all seven layouts survive a round trip, name and notes never appear in a code, and the bad setups above are refused or repaired.
2. In the browser pane: open a setup, press Space, E and 1 to 5, change something, copy, and paste into `desktop.html`. The two desktops should match. Then "Put mine back", also after a reload. Repeat with a downloaded file.
3. Paste with the shortcut switch off and on, offline, and with broken text.
4. Gallery and setup page at phone and desktop widths, with keyboard only.
5. Run the approval script on a sample issue locally before it goes online.
6. Community part: browse, try, keep, and open it offline.
7. In the virtual machine: use the Community part, then copy from Brave and paste into Selmora, with the wallpaper downloading. This is the one part a normal browser cannot prove.
