import { useId } from 'react'
import Bear from '@/components/story/Bear'
import { AdventureScene, AdventureWord } from '@/types/adventure'

type Scene = Extract<AdventureScene, 'weather' | 'wardrobe' | 'daily'>

function DressedBear({ outfit, celebrate }: { outfit: string[]; celebrate: boolean }) {
  return <g transform="translate(300 304) scale(.95)">
    {outfit.includes('umbrella') && <g data-worn="umbrella">
      <path d="M116-218V-66Q116-40 98-48" fill="none" stroke="#7c7154" strokeWidth="6" strokeLinecap="round" />
      <path d="M37-201Q116-295 195-201Q170-216 143-201Q117-216 89-201Q63-216 37-201Z" fill="#e4bd63" stroke="#a68a52" strokeWidth="3" />
      <path d="M89-201Q97-246 116-248Q138-244 143-201" fill="none" stroke="#f9e4ab" strokeWidth="4" />
    </g>}
    <Bear armL={0} armR={outfit.includes('umbrella') ? 35 : 0} eyes={celebrate ? 'happy' : 'open'} />
    {outfit.includes('coat') && <g data-worn="coat">
      <path d="M-36-126-65-111-76-58-54-52-45-83-48-24Q0-10 48-24L45-83 54-52 76-58 65-111 36-126 17-109H-17Z" fill="#8eae96" stroke="#587f6b" strokeWidth="3" strokeLinejoin="round" />
      <path d="M0-108V-23M-36-125-19-99 0-109 19-99 36-125M-34-65H-15M15-65H34" stroke="#d4e2c9" strokeWidth="4" fill="none" />
      {[-88, -66, -44].map(y => <circle key={y} cx="7" cy={y} r="2.8" fill="#e9ce8e" />)}
    </g>}
    {outfit.includes('boots') && <g data-worn="boots" fill="#d6ad59" stroke="#a48647" strokeWidth="3">
      <path d="M-45-31H-15V-2L-14 7H-62V-3Q-57-10-45-10Z" />
      <path d="M15-31H45V-10Q57-10 62-3V7H14L15-2Z" />
      <path d="M-45-24H-15M15-24H45M-62 4H-14M14 4H62" stroke="#f1d58f" strokeWidth="4" />
    </g>}
    {outfit.includes('hat') && <g data-worn="hat">
      <path d="M-39-212-30-248Q0-267 30-248L39-212Z" fill="#cd8d78" stroke="#a9705d" strokeWidth="3" />
      <path d="M-35-221H35" stroke="#f1d3a3" strokeWidth="9" />
      <ellipse cy="-211" rx="60" ry="10" fill="#d99b82" stroke="#a9705d" strokeWidth="3" />
    </g>}
  </g>
}

export default function AdventureDailyArt({ scene, item, outfit = [], celebrate = false, decorative = false }: { scene: Scene; item?: AdventureWord; outfit?: string[]; celebrate?: boolean; decorative?: boolean }) {
  const titleId = useId()
  const night = scene === 'daily' && (item?.id === 'sleep' || item?.id === 'brush')
  return <svg viewBox="0 0 600 340" className="adventure-art" role="img" aria-labelledby={titleId}>
    <title id={titleId}>{scene === 'weather' ? 'Little Bear’s weather window' : scene === 'wardrobe' ? 'Little Bear wearing your chosen outfit' : 'A little day with Little Bear'}</title>
    <rect width="600" height="340" rx="32" fill={scene === 'weather' ? '#e9efe3' : night ? '#e8e5ed' : '#f2eadc'} />
    <path d="M0 260H600V340H0Z" fill={night ? '#d2c8d4' : '#dfd0b3'} />
    <path d="M0 260H600" stroke="#ccb897" strokeWidth="5" />
    <ellipse cx="299" cy="306" rx="193" ry="24" fill={scene === 'weather' ? '#bdcda9' : '#c7cfb2'} />
    {scene === 'weather' && <>
      <rect x="302" y="30" width="251" height="218" rx="21" fill="#fff9e9" stroke="#c7b28b" strokeWidth="9" />
      <rect x="317" y="44" width="221" height="190" rx="12" fill="#c9dfdf" />
      <path d="M317 205Q375 160 439 197Q505 162 538 187V234H317Z" fill="#acc69e" />
      {item ? <image href={item.image} x="337" y="54" width="181" height="163" /> : <>
        <circle cx="474" cy="91" r="26" fill="#f0cf7b" />
        <path d="M345 122Q326 92 351 82Q373 56 392 85Q423 88 411 120Z" fill="#f3f6ec" />
      </>}
      <path d="M295 250H562" stroke="#ad936f" strokeWidth="10" strokeLinecap="round" />
      <g transform="translate(173 301) scale(.93)"><Bear armR={35} eyes={celebrate ? 'happy' : 'open'} /></g>
      {decorative && ['sunny', 'rainy', 'windy', 'snowy'].map((id, index) => <g key={id}><rect x={318 + index * 55} y="267" width="48" height="45" rx="10" fill="#fffaf0" /><image href={`/images/adventure/${id}.svg`} x={320 + index * 55} y="269" width="44" height="41" /></g>)}
    </>}
    {scene === 'wardrobe' && <>
      <rect x="34" y="45" width="152" height="224" rx="16" fill="#cfb38c" stroke="#b69872" strokeWidth="4" />
      <rect x="46" y="59" width="128" height="196" rx="9" fill="#eadbc0" />
      <path d="M54 94H167M54 220H167" stroke="#bd9c70" strokeWidth="6" strokeLinecap="round" />
      <path d="M100 82Q110 65 115 83L115 99 145 120H76L108 100" fill="none" stroke="#af8c64" strokeWidth="3" />
      {decorative && <><image href="/images/adventure/coat.svg" x="57" y="112" width="107" height="103" /><image href="/images/adventure/boots.svg" x="79" y="222" width="68" height="33" /></>}
      <rect x="443" y="57" width="112" height="199" rx="52" fill="#d6e3df" stroke="#c9b79b" strokeWidth="9" />
      <path d="M462 168 527 97M465 198 536 119" stroke="#f5f5e8" strokeWidth="9" strokeLinecap="round" opacity=".7" />
      <DressedBear outfit={outfit.length ? outfit : item ? [item.id] : decorative ? ['hat', 'coat', 'boots'] : []} celebrate={celebrate} />
    </>}
    {scene === 'daily' && <>
      <rect x="49" y="43" width="135" height="111" rx="17" fill={night ? '#8588a5' : '#c6ddda'} stroke="#cfbb97" strokeWidth="8" />
      {night ? <path d="M146 62Q119 89 150 111Q106 121 109 86Q113 66 146 62Z" fill="#f4dea1" /> : <circle cx="144" cy="82" r="22" fill="#f3d184" />}
      <path d="M60 128Q111 101 173 135" fill="none" stroke={night ? '#a3abc0' : '#a9c59e'} strokeWidth="19" />
      <g transform="translate(224 302) scale(.94)"><Bear eyes={night ? 'down' : celebrate ? 'happy' : 'open'} armR={22} /></g>
      <path d="M353 255H550M373 257V300M531 257V300" stroke="#b99a71" strokeWidth="10" strokeLinecap="round" />
      {item ? <><rect x="348" y="60" width="198" height="179" rx="25" fill="#fffcf0" stroke="#dcd5bc" strokeWidth="3" /><image href={item.image} x="364" y="69" width="168" height="160" /></> : <>
        <rect x="352" y="78" width="193" height="146" rx="20" fill="#fff9e9" stroke="#d5c5a8" strokeWidth="3" />
        {['wash', 'eat', 'brush', 'sleep'].map((id, index) => <image key={id} href={`/images/adventure/${id}.svg`} x={360 + index % 2 * 90} y={84 + Math.floor(index / 2) * 65} width="82" height="61" />)}
      </>}
    </>}
    {celebrate && <g fill="#e2b95b"><path d="m53 165 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2Z" /><path d="m556 35 4 8 9 2-7 6 2 9-8-4-8 4 2-9-7-6 9-2Z" /></g>}
  </svg>
}
