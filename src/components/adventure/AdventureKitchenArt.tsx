import { useId } from 'react'
import Bear from '@/components/story/Bear'
import { Cat, Dog } from '@/components/story/Pets'
import { AdventureServeStep, AdventureWord } from '@/types/adventure'

export default function AdventureKitchenArt({ item, meal, guest = 'bear', decorative = false, celebrate = false }: { item?: AdventureWord; meal?: AdventureWord[]; guest?: AdventureServeStep['guest']; decorative?: boolean; celebrate?: boolean }) {
  const titleId = useId()
  const servings = meal ?? (item ? [item] : decorative ? ['bread', 'milk'].map(id => ({ id, image: `/images/adventure/${id}.svg` })) : [])
  return <svg viewBox="0 0 600 340" className="adventure-art" role="img" aria-labelledby={titleId}>
    <title id={titleId}>Little Bear’s kitchen and your breakfast tray</title>
    <rect width="600" height="340" rx="32" fill="#f4ecda" />
    <path d="M0 180H600V260H0Z" fill="#e4e8d5" />
    <path d="M0 205H600M0 232H600M55 180V205M145 205V232M255 180V205M365 205V232M475 180V205M560 205V232" stroke="#f8f5e8" strokeWidth="3" />
    <rect x="37" y="39" width="118" height="105" rx="14" fill="#c9ddce" stroke="#cbb48c" strokeWidth="8" />
    <circle cx="120" cy="70" r="18" fill="#f2d183" /><path d="M46 124Q84 93 146 130" stroke="#a6c49b" strokeWidth="18" fill="none" />
    <path d="M95 43V140M41 92H150" stroke="#fff7e4" strokeWidth="5" />
    <rect x="357" y="48" width="194" height="14" rx="6" fill="#bfa17a" />
    {[378, 410, 442].map((x, i) => <g key={x}><rect x={x} y="22" width="22" height="25" rx="5" fill={['#afc5ac', '#d6b98a', '#d69f87'][i]} /><path d={`M${x + 3} 20h16`} stroke="#ac9372" strokeWidth="5" strokeLinecap="round" /></g>)}
    <path d="M488 23V44h34V23Z" fill="#c0d2cd" stroke="#88a99e" strokeWidth="2" /><path d="M521 27q19 1 4 13" stroke="#88a99e" strokeWidth="3" fill="none" />
    <rect x="462" y="88" width="83" height="116" rx="13" fill="#c7d5c3" stroke="#9bb09a" strokeWidth="3" /><path d="M464 126h79M477 103v12M477 141v23" stroke="#edf0de" strokeWidth="4" strokeLinecap="round" />
    <g transform="translate(218 291) scale(.88)">
      <Bear armL={8} armR={22} eyes={celebrate ? 'happy' : 'open'} />
      <path d="M-24-125-37-94-42-28Q0-13 42-28L37-94 24-125 13-107H-13Z" fill="#fff9e8" stroke="#cab893" strokeWidth="3" />
      <path d="M-24-66H24V-44Q0-33-24-44Z" fill="#b8c9ab" stroke="#8ca17e" strokeWidth="2" />
      <path d="M-35-218V-239Q-62-246-46-264Q-32-279-16-265Q0-289 17-265Q41-281 51-260Q63-242 36-238V-218Z" fill="#fffaf0" stroke="#cab893" strokeWidth="3" />
      <path d="M-35-225H36" stroke="#dac8a5" strokeWidth="5" />
    </g>
    {(guest === 'puppy' || decorative) && <g data-guest="puppy" transform={`translate(${decorative ? 468 : 437} 279) scale(.75)`}><Dog /></g>}
    {(guest === 'cat' || decorative) && <g data-guest="cat" transform={`translate(${decorative ? 362 : 437} 278) scale(.72)`}><Cat /></g>}
    <rect x="15" y="250" width="570" height="90" rx="18" fill="#d3b18b" />
    <rect x="8" y="241" width="584" height="17" rx="8" fill="#b28f68" />
    <path d="M30 322H570M111 264V318M491 264V318" stroke="#bd9b72" strokeWidth="3" />
    <ellipse cx="300" cy="286" rx="159" ry="40" fill="#efe2bd" stroke="#c6ad7b" strokeWidth="4" />
    <ellipse cx="300" cy="285" rx="144" ry="30" fill="#fffbeb" stroke="#e1d5ae" strokeWidth="2" />
    {servings.map((word, index) => <image key={`${word.id}-${index}`} data-served={word.id} href={word.image} x={300 + (index - (servings.length - 1) / 2) * 51 - 33} y="237" width="66" height="70" />)}
    {celebrate && <g fill="#e7bc62"><path d="m47 160 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2Z" /><path d="m566 90 4 8 9 2-7 6 2 9-8-4-8 4 2-9-7-6 9-2Z" /></g>}
  </svg>
}
