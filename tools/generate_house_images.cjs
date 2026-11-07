#!/usr/bin/env node
/**
 * S1 House Theme Image Generator
 * ===============================
 *
 * Renders the room cards, the "animal in a room" pictures and the hide-and-seek houses
 * of the House theme to public/images/house/*.svg from the same React components the
 * song animation uses (src/components/story/houseRooms.tsx), so they always match.
 * See tools/house-cards.tsx for the list of images.
 *
 * Usage (from the project root):
 *     node tools/generate_house_images.cjs
 */

const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'images', 'house')

const bundle = esbuild.buildSync({
    entryPoints: [path.join(__dirname, 'house-cards.tsx')],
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
