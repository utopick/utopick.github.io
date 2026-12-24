# Pocket apps: landing page

The page at https://utopick.github.io/ : the banners of the Pocket apps (LEARN.Pocket among them), each linking to its app, and under MORE BY UTOPICK the cards of Call of Hangul, Clockscapes, Panic State and the beta builds of CODE.Pocket, DRAW.Pocket, BYOD, Evolution Run, Picaphone, LoFi Lounge, IdleToys, LibreLaser and Space Out. Each has a banner in `img/` and a QR code in `img/qr/`.
Plain HTML, no build. Banners are copies of each app's `.github/banner.png`; refresh them here if an app's banner changes.

The version tags (v1.2.0 ...) are typed by hand: when you release an app, update its tag here (it is `APP_VERSION` in the app's `index.html`).

## Test builds

The **TEST** button in the header lists feature branches published as test pages (`test/<app>-<branch>/`). Publish one with
`../test-build.sh <app> <branch>` (it gives the copy its own storage names, so it cannot touch the real apps' data, and
removes the manifest), commit and push, and add or update its card in the `TESTS` list in `index.html`. Delete the folder and
its card when the branch is merged.

CODE.Pocket, DRAW.Pocket and BYOD have beta snapshots at `test/code-beta/`, `test/draw-beta/` and `test/byod-beta/`; LEARN.Pocket 1.0.0 is served from `test/learn-main/`, the address its beta had (its README says how to rebuild it). Rebuild them from each source repo's committed `main` files when updating these cards. The copies are served from this repository because the source repos' Pages paths are not enabled. Their browser storage is separated from other builds on this origin.

## Roadmap

Plans and ideas are in [docs/ROADMAP.md](docs/ROADMAP.md). The QR codes in `img/qr/` are made from each app address with the QR generator inside TRACK, so they can be rebuilt without any service.
