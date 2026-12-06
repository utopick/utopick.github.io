# Pocket apps: landing page

The page at https://utopick.github.io/ : the banners of the Pocket apps, each linking to its app, and under MORE BY UTOPICK the cards of Call of Hangul, Clockscapes, Panic State and six betas (Evolution Run, Picaphone, LoFi Lounge, IdleToys, LibreLaser and Space Out), each with its banner in `img/` and its QR code in `img/qr/`.
Plain HTML, no build. Banners are copies of each app's `.github/banner.png`; refresh them here if an app's banner changes.

The version tags (v1.2.0 ...) are typed by hand: when you release an app, update its tag here (it is `APP_VERSION` in the app's `index.html`).

## Test builds

The **TEST** button in the header lists feature branches published as test pages (`test/<app>-<branch>/`). Publish one with
`../test-build.sh <app> <branch>` (it gives the copy its own storage names, so it cannot touch the real apps' data, and
removes the manifest), commit and push, and add or update its card in the `TESTS` list in `index.html`. Delete the folder and
its card when the branch is merged.

## Roadmap

Plans and ideas are in [docs/ROADMAP.md](docs/ROADMAP.md). The QR codes in `img/qr/` are made from each app address with the QR generator inside TRACK, so they can be rebuilt without any service.
