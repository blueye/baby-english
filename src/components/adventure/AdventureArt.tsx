import { useId } from 'react'
import Bear from '@/components/story/Bear'
import BodyKid from '@/components/story/BodyKid'
import { Dog } from '@/components/story/Pets'
import { AdventureScene, AdventureWord } from '@/types/adventure'
import AdventureNewArt from './AdventureNewArt'
import AdventureDailyArt from './AdventureDailyArt'
import AdventureKitchenArt from './AdventureKitchenArt'
import AdventureWorldArt from './AdventureWorldArt'

interface Props {
  scene: AdventureScene
  item?: AdventureWord
  celebrate?: boolean
  decorative?: boolean
  outfit?: string[]
  meal?: AdventureWord[]
}

export default function AdventureArt({ scene, item, celebrate = false, decorative = false, outfit, meal }: Props) {
  const gradient = useId().replace(/:/g, '')
  if (scene === 'workshop' || scene === 'room' || scene === 'pets') return <AdventureNewArt scene={scene} item={item} celebrate={celebrate} decorative={decorative} />
  if (scene === 'weather' || scene === 'wardrobe' || scene === 'daily') return <AdventureDailyArt scene={scene} item={item} outfit={outfit} celebrate={celebrate} decorative={decorative} />
  if (scene === 'kitchen') return <AdventureKitchenArt item={item} meal={meal} celebrate={celebrate} decorative={decorative} />
  if (scene === 'feelings' || scene === 'positions' || scene === 'family' || scene === 'park' || scene === 'transport' || scene === 'birthday' || scene === 'shapes') return <AdventureWorldArt scene={scene} item={item} celebrate={celebrate} decorative={decorative} />
  const moving = scene === 'move'
  const sharing = scene === 'sharing' || scene === 'welcome' || scene === 'oops'
  const clubhouse = scene === 'welcome' || scene === 'oops'
  const part = item?.id
  const hand = part === 'head' ? { handL: [-20, -340] as [number, number] }
    : part === 'nose' ? { handL: [0, -277] as [number, number] }
      : part === 'hand' || part === 'clap' ? { handL: [-4, -205] as [number, number], handR: [4, -205] as [number, number], openHands: true }
        : {}

  return (
    <svg viewBox="0 0 600 340" role="img" aria-label={moving ? 'A friend playing a body game' : 'Little Bear and Puppy playing together'} className="adventure-art">
      <defs>
        <linearGradient id={gradient} x2="0" y2="1">
          <stop stopColor={moving ? '#e4f1e5' : '#e7f3ef'} />
          <stop offset="1" stopColor="#f9f5df" />
        </linearGradient>
      </defs>
      <rect width="600" height="340" rx="32" fill={`url(#${gradient})`} />
      <circle cx="505" cy="58" r="30" fill="#f6d385" />
      <path d="M0 273 Q130 213 282 271 Q450 206 600 261 V340 H0Z" fill="#c9dec0" />
      <path d="M0 307 Q200 257 380 304 Q480 282 600 299 V340 H0Z" fill="#b0cba5" />
      {clubhouse && <g>
        <rect x="58" y="88" width="28" height="196" rx="10" fill="#bd9264" />
        <circle cx="71" cy="72" r="60" fill="#8caf7d" /><circle cx="110" cy="101" r="40" fill="#99bc86" />
        <rect x="376" y="126" width="170" height="107" rx="8" fill="#d8b183" stroke="#bb9364" strokeWidth="3" />
        <path d="m360 131 103-66 101 66Z" fill="#94a783" stroke="#7f9671" strokeWidth="4" />
        <path d="M381 153h159m-159 25h159m-159 25h159" stroke="#c69f72" strokeWidth="3" />
        <rect x="437" y="150" width="45" height="47" rx="7" fill="#fff1c5" stroke="#b88b58" strokeWidth="4" /><path d="M459 153v42m-19-22h39" stroke="#b88b58" strokeWidth="3" />
      </g>}
      {[65, 105, 505, 555].map((x, i) => <g key={x} transform={`translate(${x} ${296 + i % 2 * 14})`}><path d="M0 9 V-6" stroke="#6f996e" strokeWidth="3" /><circle cy="-9" r="6" fill={i % 2 ? '#fff9eb' : '#e8b0a4'} /><circle cy="-9" r="2" fill="#d8aa62" /></g>)}
      {moving ? (
        <>
          <ellipse cx="300" cy="303" rx="70" ry="12" fill="#78976b" opacity=".18" />
          <g className={part === 'jump' ? 'adventure-jumping' : ''}>
            <g transform="translate(300 300) scale(.72)"><BodyKid {...hand} /></g>
          </g>
          <g transform="translate(470 300) scale(.78)"><Dog animate /></g>
        </>
      ) : (
        <>
          <path d="M95 270 L451 252 L509 310 L131 327Z" fill="#f4c7a6" />
          <path d="M120 280 L469 269 M115 295 L483 286 M176 266 L202 321 M252 262 L284 318 M329 259 L369 314 M403 256 L449 311" stroke="#fff1d8" strokeWidth="9" opacity=".8" />
          <g transform={`translate(${sharing ? 190 : 235} 290) scale(.93)`}>
            <Bear eyes={celebrate ? 'happy' : 'open'} mouth={celebrate ? 'big' : 'smile'} armR={sharing ? 48 : 22} armL={18} />
          </g>
          {sharing && <g transform="translate(441 285) scale(.92)"><Dog animate /></g>}
          <path d="M310 244 Q335 188 368 244" fill="none" stroke="#a77849" strokeWidth="8" />
          <path d="M292 242 H383 L371 288 H304Z" fill="#c69761" stroke="#a77849" strokeWidth="3" />
          <path d="M300 258 H377 M304 272 H373 M318 245 V286 M339 245 V286 M359 245 V286" stroke="#e8c493" strokeWidth="4" />
          {decorative && !item && <g><image href="/images/fruits/apple.svg" x="299" y="194" width="48" height="45" /><image href="/images/fruits/banana.svg" x="335" y="190" width="48" height="45" /></g>}
          {item && <image href={item.image} x="300" y="162" width="82" height="74" className="adventure-picked-fruit" />}
          {scene === 'oops' && <g fill="#d39964"><path d="M303 130 l8 -16 7 16 -8 -3Z" /><circle cx="306" cy="144" r="4" /></g>}
        </>
      )}
      {celebrate && <g fill="#e7b853"><path d="M86 87 l5 10 11 2 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -2Z" /><path d="M444 106 l4 8 9 2 -7 6 2 9 -8 -4 -8 4 2 -9 -7 -6 9 -2Z" /></g>}
    </svg>
  )
}
