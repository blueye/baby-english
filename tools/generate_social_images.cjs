#!/usr/bin/env node
/**
 * S1 Social Theme Image Generator
 * ================================
 *
 * Renders the images of the Social theme (situation cards and the speaker cards of the reply game)
 * to public/images/social/*.svg from the same React components the story "Little Bear's Day" uses
 * (src/components/story/socialScenes.tsx), so the pictures and the animation always match.
 *
 * Usage (from the project root):
 *     node tools/generate_social_images.cjs
 */

const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'images', 'social')

const bundle = esbuild.buildSync({
    entryPoints: [path.join(__dirname, 'social-cards.tsx')],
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
