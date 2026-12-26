#!/usr/bin/env node
/**
 * Card image generator for the themes whose cards live in tools/{theme}-cards.tsx
 * (picnic, pudding, delivery, sun, shapes, bell, christmas). Renders each card from the same React components
 * the story animation uses, to public/images/{theme}/*.svg.
 *
 * Usage (from the project root):
 *     node tools/generate_cards.cjs picnic
 */

const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')

const theme = process.argv[2]
const entry = path.join(__dirname, `${theme}-cards.tsx`)
if (!theme || !fs.existsSync(entry)) {
    console.error('Usage: node tools/generate_cards.cjs <theme>, with tools/<theme>-cards.tsx present')
    process.exit(1)
}
const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'images', theme)

const bundle = esbuild.buildSync({
    entryPoints: [entry],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    jsx: 'automatic',
    write: false,
    logLevel: 'error',
    alias: { '@': path.join(__dirname, '..', 'src') },
})

const loaded = { exports: {} }
new Function('module', 'exports', 'require', bundle.outputFiles[0].text)(loaded, loaded.exports, require)

fs.mkdirSync(OUTPUT_DIR, { recursive: true })
const cards = loaded.exports.renderCards()
for (const [name, svg] of Object.entries(cards)) {
    fs.writeFileSync(path.join(OUTPUT_DIR, `${name}.svg`), svg)
    console.log(`  ✓ ${name}.svg`)
}
console.log(`\nDone! ${Object.keys(cards).length} images saved to ${OUTPUT_DIR}`)
