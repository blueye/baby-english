#!/usr/bin/env node
/**
 * S1 Market Theme Image Generator
 * ================================
 *
 * Renders the word cards and pictures of the Market theme to public/images/market/*.svg
 * from the same React components the story animation uses
 * (src/components/story/marketArt.tsx, goToTheMarketScenes.tsx), so they always match.
 * See tools/market-cards.tsx for the list of images.
 *
 * Usage (from the project root):
 *     node tools/generate_market_images.cjs
 */

const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'images', 'market')

const bundle = esbuild.buildSync({
    entryPoints: [path.join(__dirname, 'market-cards.tsx')],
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
