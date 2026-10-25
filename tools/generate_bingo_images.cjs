#!/usr/bin/env node
/**
 * S1 Bingo Theme Image Generator
 * ===============================
 *
 * Renders the word cards of the Bingo theme (clap, jump, head, legs, tummy, bingo)
 * to public/images/bingo/*.svg from the same React components the song animation uses
 * (src/components/story/Bear.tsx, bingoScenes.tsx), so the cards and the animation always match.
 *
 * Usage (from the project root):
 *     node tools/generate_bingo_images.cjs
 */

const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'images', 'bingo')

const bundle = esbuild.buildSync({
    entryPoints: [path.join(__dirname, 'bingo-cards.tsx')],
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
