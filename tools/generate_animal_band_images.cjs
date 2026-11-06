const fs = require('node:fs')
const path = require('node:path')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const esbuild = require('esbuild')

const root = path.resolve(__dirname, '..')
const result = esbuild.buildSync({ entryPoints: [path.join(root, 'src/components/story/animalBandArt.tsx')], bundle: true, platform: 'node', format: 'cjs', external: ['react', 'react-dom'], write: false, logLevel: 'silent' })
const loaded = { exports: {} }
new Function('module', 'exports', 'require', result.outputFiles[0].text)(loaded, loaded.exports, require)
const { Octopus, GrayPaintPot, BandPicture } = loaded.exports
const h = React.createElement
const card = (background, child) => h('svg', { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 400 300' }, h('rect', { width: 400, height: 300, fill: '#FFFFFF' }), h('circle', { cx: 200, cy: 150, r: 124, fill: background }), child)
const pictures = {
    octopus: card('#F2EAFB', h('g', { transform: 'translate(200 246) scale(1.16)' }, h(Octopus))),
    'pot-gray': card('#EDF0F3', h('g', { transform: 'translate(205 185) scale(1.6)' }, h(GrayPaintPot))),
    band: h(BandPicture),
}
const output = path.join(root, 'public/images/animalband')
fs.mkdirSync(output, { recursive: true })
for (const [name, picture] of Object.entries(pictures)) fs.writeFileSync(path.join(output, `${name}.svg`), renderToStaticMarkup(picture) + '\n')
console.log(`Generated ${Object.keys(pictures).length} animal band pictures.`)
