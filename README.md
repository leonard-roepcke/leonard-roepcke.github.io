# leonard-roepcke.github.io

Personal portfolio: https://leonard-roepcke.github.io/

Static site (`index.html` + `img/`), no build step. Styled with the Moss & Night library (website-style-library, `@2` via jsDelivr); follow its AGENTS.md rules. Project screenshots are WebP files in `img/`. Projects largely written with AI carry an "AI-built" badge.

## Screenshots

`npm install && npm run screenshots` captures the featured projects from the live site (light + dark, 1200×750) into `img/*.webp`. Pass names to refresh only some: `npm run screenshots -- phdl iona`. Projects and themes are listed at the top of `scripts/screenshots.mjs`. Needs Chromium (`CHROMIUM_PATH`, default `/usr/bin/chromium`) and ImageMagick.
