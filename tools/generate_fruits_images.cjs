#!/usr/bin/env node
/**
 * S1 Fruits Theme Image Generator
 * ================================
 *
 * Renders the fruit stall picture of the Fruits theme
 * to public/images/fruits/stall.svg; the fruits on it are the existing single fruit pictures
 * (public/images/fruits/*.svg), so the stall and the word cards always match.
 *
 * Usage (from the project root):
 *     node tools/generate_fruits_images.cjs
 */

const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'images', 'fruits')

const bundle = esbuild.buildSync({
    entryPoints: [path.join(__dirname, 'fruits-cards.tsx')],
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
