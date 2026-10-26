#!/usr/bin/env node
/**
 * S1 Phonics Unit 1 Image Generator
 * =================================
 *
 * Renders the pictures of phonics unit 1 (s a t p i n): the decodable words,
 * the keyword pictures other themes do not have and the robot, to public/images/phonics/*.svg
 * from the same React components the animations use (src/components/story/phonicsObjects.tsx).
 *
 * Usage (from the project root):
 *     node tools/generate_phonics_images.cjs
 */

const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'images', 'phonics')

const bundle = esbuild.buildSync({
    entryPoints: [path.join(__dirname, 'phonics-cards.tsx')],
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
