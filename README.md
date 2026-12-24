# Coven

A fast mobile card game for 1 player against 1–3 rival witches. Draw ingredients, cast pairs for spells, and decide whether to end the night safely (Pour the Brew) or dare the coven for a bigger one.

**Play:** https://buttercupcreations.github.io/hex-appeal/

## Install it as an app

Open the link above once while online, then:

- **iPhone:** in Safari, tap Share → Add to Home Screen.
- **Android:** in Chrome, tap ⋮ → Install app.
- **Computer:** in Chrome, click the install icon in the address bar.

After the first visit it works offline, and your game in progress is saved on your device. It updates itself the next time you open it online.

- `index.html`: the whole game (HTML, CSS and JavaScript in one file).
- `art/`: card art used in the game (360px).
- `art/source/`: full-size 1024px originals of the card art.
- `THEME.md`: the theme guide: cards, Sisters, Omens and art direction.
- `manifest.webmanifest`, `sw.js`, `icons/`: what makes it installable and offline-ready. **Change `VERSION` in `sw.js` every time you change any file.** That is what makes installed apps show the update screen and download the new version. If you forget, installed apps keep the old version.
- `fonts/`: bundled fonts, so it needs no outside services.

Optional extras on the start screen: extra ingredients (Witch's Knot, Evil Eye, Crystal Ball, Black Candle, Mandrake) and Omens (one rule twist per night).
