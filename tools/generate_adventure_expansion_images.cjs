const fs = require('node:fs')
const path = require('node:path')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const esbuild = require('esbuild')

const root = path.resolve(__dirname, '..')
const result = esbuild.buildSync({ entryPoints: [path.join(root, 'src/components/adventure/AdventureWorldArt.tsx')], bundle: true, platform: 'node', format: 'cjs', external: ['react', 'react-dom'], write: false, logLevel: 'silent' })
const loaded = { exports: {} }
new Function('module', 'exports', 'require', result.outputFiles[0].text)(loaded, loaded.exports, require)
const { ExpansionWordPicture } = loaded.exports
const ids = ['happy', 'sad', 'angry', 'tired', 'in', 'on', 'under', 'behind', 'swing', 'slide', 'run', 'stop', 'car', 'bus', 'bike', 'train', 'cake', 'gift', 'candle', 'balloon', 'circle', 'square', 'triangle', 'blue-circle', 'red-square']
const output = path.join(root, 'public/images/adventure')
fs.mkdirSync(output, { recursive: true })
for (const id of ids) fs.writeFileSync(path.join(output, `${id}.svg`), renderToStaticMarkup(React.createElement(ExpansionWordPicture, { id })) + '\n')
console.log(`Generated ${ids.length} adventure word pictures.`)
