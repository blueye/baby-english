#!/usr/bin/env node
/**
 * S1 Seasons Song Image Generator
 * ====================================
 *
 * Renders the word cards of The Seasons Song unit to public/images/seasons/song-*.svg
 * from the same React components the story animation uses
 * (src/components/story/seasonsArt.tsx), so they always match.
 * See tools/seasons-cards.tsx for the list of images.
 *
 * Usage (from the project root):
 *     node tools/generate_seasons_song_images.cjs
 */

const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'images', 'seasons')

const bundle = esbuild.buildSync({
    entryPoints: [path.join(__dirname, 'seasons-cards.tsx')],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    jsx: 'automatic',
    write: false,
    logLevel: 'error',
})

const loaded = { exports: {} }
new Function('module', 'exports', 'require', bundle.outputFiles[0].text)(loaded, loaded.exports, require)

fs.mkdirSync(OUTPUT_DIR, { recursive: true })
const cards = loaded.exports.renderCards()
for (const [word, svg] of Object.entries(cards)) {
    fs.writeFileSync(path.join(OUTPUT_DIR, `${word}.svg`), svg)
    console.log(`  ✓ ${word}.svg`)
}
console.log(`\nDone! ${Object.keys(cards).length} images saved to ${OUTPUT_DIR}`)
