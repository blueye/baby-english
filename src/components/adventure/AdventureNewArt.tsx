import { useId } from 'react'
import Bear from '@/components/story/Bear'
import { Bird, Cat, Dog, Fish } from '@/components/story/Pets'
import { ThingArt } from '@/components/story/thingsObjects'
import { AdventureScene, AdventureWord } from '@/types/adventure'

type Scene = Extract<AdventureScene, 'workshop' | 'room' | 'pets'>

export function AdventureSearchPicture({ word }: { word: AdventureWord }) {
  const id = word.id
  return <svg viewBox="0 0 200 200" aria-hidden="true">
    {id === 'dog' && <g transform="translate(100 184) scale(1.12)"><Dog /></g>}
    {id === 'cat' && <g transform="translate(100 184) scale(1.1)"><Cat /></g>}
    {id === 'bird' && <g transform="translate(100 175) scale(1.2)"><Bird /></g>}
    {id === 'fish' && <g transform="translate(115 151) scale(1.45)"><Fish /></g>}
    {(id === 'toy' || id === 'book' || id === 'bag' || id === 'cup') && <g transform="translate(100 100) scale(1.7)"><ThingArt thing={id} /></g>}
  </svg>
}

export function AdventureScenery({ scene }: { scene: Scene }) {
  if (scene === 'room') return <>
    <rect width="600" height="340" rx="32" fill="#f3ead7" />
    <path d="M0 248H600V340H0Z" fill="#dec8a8" />
    <path d="M0 275H600M0 310H600M110 249V275M285 276V310M468 310V340" stroke="#d0b590" strokeWidth="2" />
    <path d="M0 248H600" stroke="#c6ad86" strokeWidth="6" />
    <rect x="58" y="43" width="138" height="116" rx="12" fill="#b9d8d0" stroke="#c9b28d" strokeWidth="10" />
    <path d="M127 44V155M61 100H193" stroke="#f7f1df" strokeWidth="6" />
    <path d="M77 82Q99 60 116 82M139 130Q157 107 176 125" stroke="#eff4e2" strokeWidth="13" strokeLinecap="round" />
    <rect x="235" y="48" width="296" height="155" rx="12" fill="#d4b58c" />
    <rect x="246" y="59" width="274" height="132" rx="6" fill="#e8d7b9" />
    <path d="M239 133H528M344 54V198" stroke="#c39f71" strokeWidth="9" />
    <ellipse cx="288" cy="293" rx="179" ry="32" fill="#a7bf9a" />
    <ellipse cx="288" cy="293" rx="148" ry="24" fill="none" stroke="#dae1bf" strokeWidth="3" strokeDasharray="7 7" />
    <path d="M50 197H157L148 250H60Z" fill="#d3a677" stroke="#b98f64" strokeWidth="3" />
    <path d="M63 213H146M72 230H140" stroke="#ebcba4" strokeWidth="5" />
    <circle cx="559" cy="90" r="18" fill="#f4d48c" /><path d="M559 78V91L566 96" stroke="#af9164" strokeWidth="3" fill="none" />
  </>
  if (scene === 'pets') return <>
    <rect width="600" height="340" rx="32" fill="#e9f0dc" />
    <circle cx="94" cy="60" r="29" fill="#f5d486" />
    <path d="M0 240Q126 184 275 235Q441 174 600 228V340H0Z" fill="#bcd2a8" />
    <path d="M0 289Q185 239 355 282Q506 252 600 291V340H0Z" fill="#a4c191" />
    <path d="M86 232L186 216 235 255 134 272Z" fill="#eed5ac" opacity=".8" />
    <path d="M492 224Q505 178 560 195Q609 205 582 266Q540 305 472 274Q439 250 492 224Z" fill="#b8d6d2" stroke="#8fb8ae" strokeWidth="4" />
    <path d="M488 263Q516 274 546 265M517 216Q541 225 562 215" stroke="#e7f1dc" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M400 134L420 61 440 140" stroke="#b79266" strokeWidth="15" fill="none" strokeLinecap="round" />
    <circle cx="421" cy="37" r="57" fill="#9fbc87" /><circle cx="466" cy="61" r="43" fill="#a7c28e" /><circle cx="376" cy="63" r="38" fill="#b0c995" />
    <path d="M382 118Q419 139 455 117L448 142Q419 159 388 140Z" fill="#ba956b" stroke="#9d7e58" strokeWidth="3" />
    <path d="M391 128L443 139M398 141L444 127" stroke="#d4b28a" strokeWidth="3" />
    {[42, 263, 324, 571].map((x, index) => <g key={x} transform={`translate(${x} ${278 + index % 2 * 23})`}><path d="M0 11V-5" stroke="#759968" strokeWidth="3" /><circle cy="-7" r="6" fill={index % 2 ? '#f5e5ad' : '#e6b5a2'} /><circle cy="-7" r="2" fill="#bf955d" /></g>)}
  </>
  return <>
    <rect width="600" height="340" rx="32" fill="#efe9d6" />
    <path d="M0 261H600V340H0Z" fill="#d1daba" />
    <rect x="41" y="45" width="133" height="114" rx="11" fill="#c4dbd4" stroke="#d8c8aa" strokeWidth="9" />
    <path d="M107 46V156M44 102H171" stroke="#fcf6e8" strokeWidth="5" />
    <path d="M341 61H526V198H341Z" fill="#fff9ec" stroke="#bb9970" strokeWidth="8" />
    <path d="M355 185L366 242M514 185L530 242" stroke="#b79469" strokeWidth="8" />
    <path d="M390 96Q368 70 353 102Q339 127 370 137Q398 138 390 96Z" fill="#e89d88" />
    <path d="M463 89Q477 62 497 91Q511 118 484 128Q455 122 463 89Z" fill="#eccf7d" />
    <path d="M371 138Q382 151 370 169M483 128Q470 144 483 164" stroke="#acb39b" strokeWidth="2" fill="none" />
    <rect x="70" y="243" width="467" height="18" rx="7" fill="#bd9b71" /><path d="M100 261L92 330M503 261L515 330" stroke="#aa8b65" strokeWidth="12" />
    {([['#e75c51', 321], ['#f3cf61', 368], ['#619bc9', 415], ['#80ac72', 462]] as const).map(([color, x]) => <g key={x} transform={`translate(${x} 212)`}><rect width="32" height="28" rx="6" fill={color} stroke="#fdf8e9" strokeWidth="4" /><path d="M16 0L21-26" stroke="#947951" strokeWidth="5" /><path d="M20-24L23-36" stroke={color} strokeWidth="8" strokeLinecap="round" /></g>)}
  </>
}

export default function AdventureNewArt({ scene, item, celebrate = false, decorative = false, empty = false }: { scene: Scene; item?: AdventureWord; celebrate?: boolean; decorative?: boolean; empty?: boolean }) {
  const titleId = useId()
  return <svg viewBox="0 0 600 340" className="adventure-art" role="img" aria-labelledby={titleId}>
    <title id={titleId}>{scene === 'workshop' ? 'Little Bear’s color workshop' : scene === 'room' ? 'Little Bear’s tidy-up room' : 'The animal friends garden'}</title>
    <AdventureScenery scene={scene} />
    {!empty && <>
      {scene === 'workshop' && <g transform="translate(223 294) scale(.93)"><Bear eyes={celebrate ? 'happy' : 'open'} armR={35} armL={15} /></g>}
      {scene === 'room' && <>
        <g transform="translate(205 310) scale(.82)"><Bear eyes={celebrate ? 'happy' : 'open'} armR={20} /></g>
        {decorative && <><g transform="translate(291 112) scale(.64)"><ThingArt thing="book" /></g><g transform="translate(108 220) scale(.66)"><ThingArt thing="toy" /></g><g transform="translate(492 259) scale(.75)"><ThingArt thing="bag" /></g><g transform="translate(455 105) scale(.6)"><ThingArt thing="cup" /></g></>}
      </>}
      {scene === 'pets' && <>
        <g transform="translate(159 284) scale(.85)"><Dog animate /></g><g transform="translate(287 276) scale(.78)"><Cat animate /></g>
        {decorative && <><g transform="translate(420 135) scale(.68)"><Bird /></g><g transform="translate(530 271) scale(.72)"><Fish /></g></>}
      </>}
      {item && <g><rect x={scene === 'workshop' ? 388 : 323} y="160" width="105" height="91" rx="18" fill="#fffaf0" stroke="#dfd2b5" strokeWidth="2" /><image href={item.image} x={scene === 'workshop' ? 394 : 329} y="164" width="93" height="81" /></g>}
    </>}
    {celebrate && <g fill="#e6b958"><path d="m52 74 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2Z" /><path d="m552 160 4 8 9 2-7 6 2 9-8-4-8 4 2-9-7-6 9-2Z" /></g>}
  </svg>
}
