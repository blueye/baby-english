#!/usr/bin/env node
/**
 * S1 Family Theme Image Generator
 * ================================
 *
 * Renders the images of the Family theme (word cards, the family photo and the peekaboo cards)
 * to public/images/family/*.svg from the same React components the story animation uses
 * (src/components/story/Family.tsx), so the pictures and the animation always match.
 *
 * Usage (from the project root):
 *     node tools/generate_family_images.cjs
 */

const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'images', 'family')

const bundle = esbuild.buildSync({
    entryPoints: [path.join(__dirname, 'family-cards.tsx')],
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
