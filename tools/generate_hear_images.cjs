#!/usr/bin/env node
/**
 * S1 "What Do You Hear?" Image Generator
 * ======================================
 *
 * Renders the rooster card and the "only the call is heard" pictures of the class song
 * "What Do You Hear?" to public/images/hear/*.svg from the same React components the
 * song animation uses (src/components/story/whatDoYouHearScenes.tsx), so they always match.
 * See tools/hear-cards.tsx for the list of images.
 *
 * Usage (from the project root):
 *     node tools/generate_hear_images.cjs
 */

const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'images', 'hear')

const bundle = esbuild.buildSync({
    entryPoints: [path.join(__dirname, 'hear-cards.tsx')],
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
