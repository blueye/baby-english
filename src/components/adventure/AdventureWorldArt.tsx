import { useId } from 'react'
import Bear from '@/components/story/Bear'
import { Cat, Dog } from '@/components/story/Pets'
import { AdventureScene, AdventureWord } from '@/types/adventure'

type WorldScene = Extract<AdventureScene, 'feelings' | 'positions' | 'family' | 'park' | 'transport' | 'birthday' | 'shapes'>

function Toy({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cy="-38" rx="33" ry="39" fill="#cda375" /><ellipse cx="-22" cy="-5" rx="17" ry="9" fill="#ae8058" /><ellipse cx="22" cy="-5" rx="17" ry="9" fill="#ae8058" />
    <circle cx="-29" cy="-112" r="14" fill="#bc8b5c" /><circle cx="29" cy="-112" r="14" fill="#bc8b5c" /><circle cy="-86" r="38" fill="#cda375" />
    <ellipse cy="-72" rx="22" ry="15" fill="#f2d5a2" /><circle cx="-14" cy="-91" r="3" fill="#604b35" /><circle cx="14" cy="-91" r="3" fill="#604b35" /><ellipse cy="-78" rx="6" ry="4" fill="#604b35" />
    <path d="M-8-65Q0-58 8-65" fill="none" stroke="#795a3b" strokeWidth="2" strokeLinecap="round" /><path d="M-25-48 25-48M0-70V-44" stroke="#92ad8b" strokeWidth="9" />
  </g>
}

export function LocationWorld({ location }: { location?: string }) {
  return <g data-location={location ?? 'none'}>
    <rect width="600" height="380" rx="30" fill="#f2ebdc" /><path d="M0 315H600V380H0Z" fill="#dbd9bb" />
    <rect x="42" y="32" width="116" height="94" rx="13" fill="#cee0d1" stroke="#cab28a" strokeWidth="7" /><circle cx="124" cy="61" r="17" fill="#efd083" /><path d="M98 35V123M46 81H153" stroke="#fff8e5" strokeWidth="5" />
    <path d="M217 267V351M431 267V351" stroke="#b6966f" strokeWidth="15" strokeLinecap="round" /><rect x="201" y="253" width="246" height="17" rx="7" fill="#b6966f" />
    {location === 'behind' && <Toy x={397} y={229} scale={.67} />}
    <path d="M244 153H396V249H244Z" fill="#d7b180" stroke="#ae895b" strokeWidth="3" />
    <path d="M244 153 269 137H420L396 153Z" fill="#e5c69b" stroke="#ae895b" strokeWidth="3" />
    {location === 'in' ? <><rect x="255" y="163" width="130" height="74" rx="6" fill="#98754e" /><Toy x={321} y={244} scale={.55} /><path d="M245 218H396V249H245Z" fill="#d7b180" stroke="#ae895b" strokeWidth="3" /></> : <path d="M320 154V249M245 184H396" stroke="#c09a69" strokeWidth="3" />}
    {location === 'on' && <Toy x={320} y={139} scale={.65} />}
    {location === 'under' && <Toy x={321} y={356} scale={.58} />}
    {!location && <Toy x={111} y={318} scale={.7} />}
    <path d="M55 351Q111 338 167 351" fill="none" stroke="#c0c9a7" strokeWidth="9" strokeLinecap="round" />
  </g>
}

function WordSymbol({ id }: { id: string }) {
  if (['happy', 'sad', 'angry', 'tired'].includes(id)) return <>
    <circle cx="56" cy="35" r="21" fill="#b88a5b" /><circle cx="144" cy="35" r="21" fill="#b88a5b" /><circle cx="100" cy="86" r="67" fill="#cba075" />
    <ellipse cx="100" cy="112" rx="36" ry="27" fill="#f0d6a7" /><ellipse cx="100" cy="101" rx="10" ry="7" fill="#725133" />
    {id === 'happy' ? <path d="M64 79q11-15 22 0m28 0q11-15 22 0M83 120q17 22 34 0" fill="none" stroke="#725133" strokeWidth="5" strokeLinecap="round" /> : id === 'tired' ? <><path d="M64 80q11 9 22 0m28 0q11 9 22 0" fill="none" stroke="#725133" strokeWidth="5" strokeLinecap="round" /><ellipse cx="100" cy="127" rx="9" ry="12" fill="#906b50" /><path d="M158 18h20l-20 23h20" fill="none" stroke="#aab7b4" strokeWidth="4" /></> : <><circle cx="76" cy="82" r="5" fill="#725133" /><circle cx="124" cy="82" r="5" fill="#725133" /><path d={id === 'sad' ? 'M84 132q16-16 32 0M63 64l22 3m30 0 22-3' : 'M84 130q16-10 32 0M62 63l24 9m28 0 24-9'} fill="none" stroke="#725133" strokeWidth="4" strokeLinecap="round" />{id === 'sad' && <path d="M145 99q-14 19 0 22 14-3 0-22Z" fill="#9bc4cd" />}</>}
    <ellipse cx="57" cy="106" rx="10" ry="6" fill="#d99587" opacity=".6" /><ellipse cx="143" cy="106" rx="10" ry="6" fill="#d99587" opacity=".6" />
  </>
  if (['in', 'on', 'under', 'behind'].includes(id)) return <g transform="translate(2 25) scale(.326)"><LocationWorld location={id} /></g>
  if (id === 'swing') return <><path d="M22 156 49 24H151l27 132M47 24H153" stroke="#ac916c" strokeWidth="9" fill="none" strokeLinecap="round" /><path d="M75 29V127M125 29V127" stroke="#c8b38c" strokeWidth="4" /><path d="M64 129h72v12H64Z" fill="#a6b999" /><Toy x={100} y={132} scale={.55} /></>
  if (id === 'slide') return <><path d="M31 149 65 38h47l57 101q13 19 25 9" stroke="#8fae9f" strokeWidth="13" fill="none" strokeLinejoin="round" /><path d="M36 124h37m-30-25h38m-29-25h37M65 38V21h47v17" stroke="#b99c73" strokeWidth="7" fill="none" /><Toy x={119} y={94} scale={.4} /></>
  if (id === 'run') return <><circle cx="108" cy="32" r="22" fill="#e5bb91" /><path d="m100 57-17 44 32 17 19 39M84 101l-35 33-22-3m66-64-35 13-19-19m55 15 32 9 25-18" stroke="#8fac9b" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="m28 143 20 4m80 20h20" stroke="#ad8f6d" strokeWidth="8" strokeLinecap="round" /><path d="M21 89H9m33 17H20" stroke="#c6d5c1" strokeWidth="5" strokeLinecap="round" /></>
  if (id === 'stop') return <><path d="M65 151 39 99q-6-19 9-22l19 22V37q0-17 13-15 12 1 12 15v40-58q1-17 14-15 12 2 12 17v57-43q0-17 13-15 12 1 12 17v44-25q0-17 13-15 12 1 12 17v51q0 47-29 52Z" fill="#e4b991" stroke="#bd936c" strokeWidth="3" strokeLinejoin="round" /><path d="M68 109q22-20 45 1M92 84v13m26-13v13m25-13v13" stroke="#c69f78" strokeWidth="4" fill="none" strokeLinecap="round" /></>
  if (id === 'car') return <><path d="M24 97 48 87 69 49h65l27 39 25 11v42H24Z" fill="#d99d81" stroke="#a87e64" strokeWidth="3" /><path d="m77 59-17 29h37V59Zm31 0v29h39l-19-29Z" fill="#dce9de" />{[57, 154].map(x => <g key={x}><circle cx={x} cy="142" r="21" fill="#697f75" /><circle cx={x} cy="142" r="10" fill="#e4dfc6" /></g>)}</>
  if (id === 'bus' || id === 'train') return <>
    <rect x="18" y={id === 'bus' ? 44 : 59} width="165" height="94" rx="18" fill={id === 'bus' ? '#d6b765' : '#8eafa5'} stroke="#8b8f70" strokeWidth="3" />
    {[32, 66, 100].map(x => <rect key={x} x={x} y="61" width="25" height="32" rx="6" fill="#dce9df" />)}<rect x="143" y="61" width="25" height="65" rx="5" fill="#dce9df" />
    {[52, 151].map(x => <g key={x}><circle cx={x} cy="141" r="19" fill="#697f75" /><circle cx={x} cy="141" r="9" fill="#e4dfc6" /></g>)}
    {id === 'train' ? <><path d="M10 165H193M35 164l-6 10m41-10-6 10m41-10-6 10m41-10-6 10m41-10-6 10" stroke="#b9ab8a" strokeWidth="4" /><path d="M42 58V30h22v28" fill="#8eafa5" stroke="#698d83" strokeWidth="3" /><circle cx="53" cy="17" r="9" fill="#d5ded1" /></> : <path d="M25 111H133" stroke="#f6e2a7" strokeWidth="7" />}
  </>
  if (id === 'bike') return <><g stroke="#7d9b8c" strokeWidth="5" fill="none"><circle cx="45" cy="123" r="32" /><circle cx="156" cy="123" r="32" /><path d="m45 123 41-59 30 59H45l49-41h47l15 41M87 64l-5-17m-15 0h30m39 35-7-42h22" /></g><circle cx="114" cy="123" r="7" fill="#d2ad70" /></>
  if (id === 'cake') return <><ellipse cx="100" cy="154" rx="84" ry="13" fill="#c4d0b4" /><path d="M31 66h138v76q-69 23-138 0Z" fill="#e1b18b" stroke="#bd946e" strokeWidth="3" /><ellipse cx="100" cy="66" rx="69" ry="22" fill="#f6d9ad" stroke="#bd946e" strokeWidth="3" /><path d="M32 71q15 26 28 0 16 31 29 3 16 28 30-2 16 27 31-1l18-2" fill="#fff2d5" /><path d="M33 114q68 21 134 0" stroke="#f7e3be" strokeWidth="8" /><circle cx="100" cy="57" r="9" fill="#cc8a75" /></>
  if (id === 'gift') return <><rect x="36" y="64" width="129" height="91" rx="9" fill="#a5c0aa" stroke="#7f9f86" strokeWidth="3" /><rect x="29" y="53" width="143" height="29" rx="7" fill="#b9ceae" stroke="#7f9f86" strokeWidth="3" /><path d="M100 55V156M35 111H165" stroke="#f2d28e" strokeWidth="18" /><path d="M100 55Q40 48 63 23q22-13 37 32Zm0 0q59-6 37-31-23-14-37 31Z" fill="#efd396" stroke="#cfad6a" strokeWidth="3" /></>
  if (id === 'candle') return <><ellipse cx="101" cy="161" rx="46" ry="8" fill="#e2e2cd" /><rect x="80" y="67" width="42" height="89" rx="7" fill="#df9f8b" stroke="#be8172" strokeWidth="3" /><path d="m81 88 39-13m-39 38 39-14m-39 38 39-14" stroke="#f6dcae" strokeWidth="7" /><path d="M101 65V51" stroke="#8b7956" strokeWidth="3" /><path d="M101 12Q65 51 101 53q36-2 0-41Z" fill="#ebc36d" /><path d="M101 32q-17 20 0 21 17-1 0-21Z" fill="#f9e5a3" /></>
  if (id === 'balloon') return <><path d="M100 124q25 17 0 32-13 10 3 20" stroke="#b4ba9e" strokeWidth="3" fill="none" /><path d="m93 123 7-12 8 12Z" fill="#d39d8c" /><ellipse cx="100" cy="67" rx="47" ry="58" fill="#dba38f" stroke="#b98271" strokeWidth="3" /><ellipse cx="83" cy="44" rx="10" ry="19" fill="#f6d3b6" transform="rotate(24 83 44)" /></>
  if (id === 'circle' || id === 'blue-circle') return <circle cx="100" cy="90" r="64" fill={id === 'blue-circle' ? '#87adca' : '#dc9884'} stroke={id === 'blue-circle' ? '#658fae' : '#b97565'} strokeWidth="4" />
  if (id === 'square' || id === 'red-square') return <rect x="36" y="26" width="128" height="128" rx="4" fill={id === 'red-square' ? '#dc9884' : '#87adca'} stroke={id === 'red-square' ? '#b97565' : '#658fae'} strokeWidth="4" />
  if (id === 'triangle') return <path d="M100 15 181 158H19Z" fill="#e6c579" stroke="#bea25b" strokeWidth="4" strokeLinejoin="round" />
  return null
}

export function ExpansionWordPicture({ id }: { id: string }) {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 180" fill="none"><WordSymbol id={id} /></svg>
}

export default function AdventureWorldArt({ scene, item, celebrate = false, decorative = false }: { scene: WorldScene; item?: AdventureWord; celebrate?: boolean; decorative?: boolean }) {
  const titleId = useId()
  if (scene === 'positions') return <svg viewBox="0 0 600 380" className="adventure-art" role="img" aria-labelledby={titleId}><title id={titleId}>Little Bear’s toy hiding place</title><LocationWorld location={item?.id} /></svg>
  const feeling = scene === 'feelings' ? item?.id : undefined
  return <svg viewBox="0 0 600 360" className="adventure-art" role="img" aria-labelledby={titleId}>
    <title id={titleId}>{({ feelings: 'Little Bear’s feelings cottage', family: 'Our storybook family album', park: 'The little playground', transport: 'Our pretend travel station', birthday: 'A birthday for toy friends', shapes: 'The shape building workshop' })[scene]}</title>
    <rect width="600" height="360" rx="32" fill={scene === 'park' || scene === 'transport' ? '#e6efdf' : '#f4ecdd'} />
    <circle cx="522" cy="54" r="25" fill="#efd38d" /><path d="M0 280Q148 235 302 276Q465 233 600 274V360H0Z" fill="#c8d6b6" />
    {scene === 'feelings' && <><rect x="51" y="64" width="162" height="111" rx="24" fill="#e4c6a0" /><path d="m38 76 95-57 93 57" stroke="#b39a77" strokeWidth="9" fill="none" strokeLinecap="round" /><rect x="84" y="91" width="94" height="64" rx="14" fill="#eaf0dc" /><path d="M131 94V152M87 123H175" stroke="#c4b48c" strokeWidth="5" /><ellipse cx="265" cy="306" rx="120" ry="22" fill="#b6c6a8" /></>}
    {scene === 'family' && <><rect x="300" y="42" width="248" height="188" rx="16" fill="#e4cfa9" stroke="#b59b74" strokeWidth="7" /><path d="M421 48V223" stroke="#c7ae86" strokeWidth="5" />{(decorative ? ['mom', 'dad', 'grandma', 'grandpa'] : []).map((id, i) => <image key={id} href={`/images/family/${id}.svg`} x={314 + i % 2 * 117} y={51 + Math.floor(i / 2) * 86} width="98" height="78" />)}</>}
    {scene === 'park' && <><path d="M41 268 75 70H196l35 198M75 70H196" stroke="#b29871" strokeWidth="12" fill="none" strokeLinecap="round" /><path d="M106 75V211M166 75V211" stroke="#c6b38d" strokeWidth="5" /><path d="M95 211H177V225H95Z" fill="#90ad95" /><path d="M377 265 407 101h65l88 159" stroke="#96b6a3" strokeWidth="18" fill="none" strokeLinejoin="round" /><path d="M389 217h45m-36-43h45m-38-44h45" stroke="#b79b74" strokeWidth="7" /></>}
    {scene === 'transport' && <><path d="M0 275H600V340H0Z" fill="#b8c1ad" /><path d="M0 306H600" stroke="#f9f5dc" strokeWidth="5" strokeDasharray="35 22" /><path d="M423 86V256" stroke="#b39b76" strokeWidth="9" /><rect x="365" y="71" width="117" height="58" rx="14" fill="#e4c884" stroke="#b9a16c" strokeWidth="3" /><path d="m390 100 27-14m-27 14 27 14M388 100H459" fill="none" stroke="#8a815d" strokeWidth="4" />{decorative && <g transform="translate(337 151) scale(1.1)"><WordSymbol id="bus" /></g>}</>}
    {scene === 'birthday' && <><path d="M22 48Q299 131 577 48" stroke="#b4ad89" strokeWidth="3" fill="none" />{[70, 155, 240, 325, 410, 495].map((x, i) => <path key={x} d={`M${x} ${68 + (2 - Math.abs(2 - i)) * 9}l20 32 20-29Z`} fill={['#d8a08b', '#e2c379', '#9dbb9a'][i % 3]} />)}<rect x="262" y="251" width="283" height="16" rx="7" fill="#b79a72" /><path d="M284 267V337M523 267V337" stroke="#b79a72" strokeWidth="12" />{decorative && <><g transform="translate(335 129) scale(.68)"><WordSymbol id="cake" /></g><g transform="translate(450 50) scale(.55)" className="adventure-balloon-sway"><WordSymbol id="balloon" /></g></>}</>}
    {scene === 'shapes' && <><rect x="315" y="45" width="223" height="199" rx="18" fill="#fff8e6" stroke="#c8b28b" strokeWidth="8" /><path d="M337 246L326 330M513 246L527 330" stroke="#b59b75" strokeWidth="10" />{decorative && <><g transform="translate(341 62) scale(.38)"><WordSymbol id="triangle" /></g><g transform="translate(418 111) scale(.4)"><WordSymbol id="square" /></g><g transform="translate(340 146) scale(.35)"><WordSymbol id="circle" /></g></>}</>}
    <g transform={`translate(${scene === 'park' ? 297 : 217} 311) scale(.9)`}><g className={scene === 'park' && item?.id === 'run' ? 'adventure-run-preview' : ''}>
      <Bear eyes={feeling === 'happy' ? 'happy' : feeling === 'sad' || feeling === 'tired' ? 'down' : feeling === 'angry' ? 'squeeze' : celebrate ? 'happy' : 'open'} mouth={feeling === 'tired' ? 'o' : feeling === 'sad' || feeling === 'angry' ? 'open' : 'smile'} armR={scene === 'park' && item?.id === 'stop' ? 55 : 20} />
    </g></g>
    {scene === 'feelings' && feeling === 'angry' && <path d="m243 100 8 8-5 9m15-22-8 7 5 9" stroke="#bb886f" strokeWidth="4" fill="none" />}
    {scene === 'feelings' && <g transform="translate(461 311) scale(.67)"><Dog /></g>}
    {scene === 'family' && !item && <g transform="translate(95 316) scale(.6)"><Cat /></g>}
    {item && <g className={scene === 'transport' ? 'adventure-ride-preview' : ''}><rect x={scene === 'park' ? 405 : 340} y="154" width="145" height="123" rx="24" fill="#fffaf0" stroke="#ded2b4" strokeWidth="3" /><image href={item.image} x={scene === 'park' ? 414 : 349} y="160" width="127" height="111" /></g>}
    {celebrate && <g fill="#e2b65b"><path d="m53 191 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2Z" /><path d="m557 143 4 8 9 2-7 6 2 9-8-4-8 4 2-9-7-6 9-2Z" /></g>}
  </svg>
}
