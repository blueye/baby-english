import { CSSProperties } from 'react'
import { Elephant } from './ZooAnimals'

const ARMS = [
    'M-47-67Q-78-72-95-46Q-114-14-133-29',
    'M-34-57Q-68-42-69-12Q-67 5-88 1',
    'M-21-51Q-48-32-42-6Q-37 10-59 17',
    'M-8-47Q-23-22-14-2Q-6 12-26 23',
    'M8-47Q23-22 14-2Q6 12 26 23',
    'M21-51Q48-32 42-6Q37 10 59 17',
    'M34-57Q68-42 69-12Q67 5 88 1',
    'M47-67Q78-72 95-46Q114-14 133-29',
]

export function Octopus({ animate = false, music = false }: { animate?: boolean; music?: boolean }) {
    return <g>
        {ARMS.map((d, index) => <g key={d} data-band-arm={index + 1} className={animate ? 'animal-band-arm' : undefined} style={{ '--arm-delay': `${index * -.14}s` } as CSSProperties}>
            <path d={d} stroke={index % 2 ? '#A387CC' : '#9276BE'} strokeWidth="18" fill="none" strokeLinecap="round" />
        </g>)}
        <ellipse cy="-104" rx="62" ry="66" fill="#B49DDA" />
        <ellipse cx="-24" cy="-113" rx="7" ry="9" fill="#44345C" /><ellipse cx="24" cy="-113" rx="7" ry="9" fill="#44345C" />
        <circle cx="-22" cy="-116" r="2.5" fill="white" /><circle cx="26" cy="-116" r="2.5" fill="white" />
        <path d="M-13-84q13 16 26 0" stroke="#644D80" strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse cx="-40" cy="-93" rx="10" ry="6" fill="#D9B2DA" /><ellipse cx="40" cy="-93" rx="10" ry="6" fill="#D9B2DA" />
        {music && <g className={animate ? 'animal-band-shakers' : undefined}>
            {[-126, 126].map((x, index) => <g key={x} transform={`translate(${x} -40) rotate(${index ? 20 : -20})`}>
                <path d="M0 5V-27" stroke="#B18D61" strokeWidth="9" strokeLinecap="round" />
                <ellipse cy="-39" rx="18" ry="24" fill={index ? '#EACB77' : '#D79A81'} stroke="#AB885F" strokeWidth="2" />
                <path d="M-17-39H17" stroke="#FBEDD0" strokeWidth="6" />
            </g>)}
        </g>}
    </g>
}

export function GrayPaintPot() {
    return <g>
        <path d="M-51-62H51L43 24Q0 43-43 24Z" fill="#9AA5B1" stroke="#7D8A97" strokeWidth="5" />
        <ellipse cy="-62" rx="51" ry="15" fill="#D2D7DD" stroke="#7D8A97" strokeWidth="5" />
        <ellipse cy="-62" rx="38" ry="8" fill="#9AA5B1" />
        <path d="M-44-49Q-92-41-76-1q7 16 30 13" stroke="#C7B28F" strokeWidth="7" fill="none" />
        <path d="M-25-39V5" stroke="#CAD1D8" strokeWidth="8" strokeLinecap="round" />
    </g>
}

function Drum({ animated }: { animated: boolean }) {
    return <g className={animated ? 'animal-band-drum' : undefined}>
        <path d="M-48-59H48V-9q-48 18-96 0Z" fill="#D99B7F" stroke="#AE7C64" strokeWidth="4" />
        <path d="m-42-54 13 43 18-43 21 43 20-43 13 43" stroke="#EAC986" strokeWidth="4" fill="none" />
        <ellipse cy="-59" rx="49" ry="14" fill="#FCEDD0" stroke="#AE7C64" strokeWidth="4" />
        <path d="M-28 3-35 24M28 3l7 21" stroke="#AB916D" strokeWidth="6" strokeLinecap="round" />
    </g>
}

function Notes({ animated }: { animated: boolean }) {
    return <g className={animated ? 'animal-band-notes' : undefined} fill="#B7A368" stroke="#B7A368" strokeWidth="5" strokeLinecap="round">
        <path d="M146 127V88l26 7M650 116V77l24 8M522 83V48l28-6V77" fill="none" />
        <ellipse cx="137" cy="129" rx="11" ry="7" transform="rotate(-20 137 129)" /><ellipse cx="641" cy="118" rx="11" ry="7" transform="rotate(-20 641 118)" />
        <ellipse cx="513" cy="85" rx="11" ry="7" /><ellipse cx="541" cy="79" rx="11" ry="7" />
    </g>
}

export function BandPicture({ focus = 'together', animated = false }: { focus?: 'elephant' | 'gray' | 'octopus' | 'together'; animated?: boolean }) {
    const together = focus === 'together'
    const label = { elephant: 'An elephant on our pretend music stage', gray: 'A gray elephant on our pretend music stage', octopus: 'An octopus on our pretend music stage', together: 'An elephant and an octopus in a pretend animal band' }[focus]
    return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" className="w-full h-full block" role="img" aria-label={label}>
        <rect width="800" height="450" fill="#F6EDDA" />
        <path d="M0 0H800V55Q400 115 0 55Z" fill="#A3BEAF" />
        <path d="M0 0H85Q103 144 53 333H0ZM800 0H715Q697 144 747 333H800Z" fill="#A3BEAF" />
        <path d="M10 38Q400 115 790 38" stroke="#D2B775" strokeWidth="8" fill="none" />
        <ellipse cx="400" cy="321" rx="304" ry="123" fill="#FFF7DE" />
        <rect y="383" width="800" height="67" fill="#D9BF93" /><path d="M0 399H800M0 427H800" stroke="#C7AA7E" strokeWidth="3" />
        <Notes animated={animated} />
        {(together || focus === 'elephant' || focus === 'gray') && <>
            <g transform={`translate(${together ? 272 : 440} 376) scale(${together ? 1.38 : 1.7})`}><g className={animated ? 'animal-band-elephant' : undefined}><Elephant /></g></g>
            <g transform={`translate(${together ? 130 : 250} 365) scale(.95)`}><Drum animated={animated} /></g>
        </>}
        {(together || focus === 'octopus') && <g transform={`translate(${together ? 588 : 400} 355) scale(${together ? 1.16 : 1.64})`}><Octopus animate={animated} music /></g>}
        {focus === 'gray' && <g transform="translate(675 326) scale(.75)"><GrayPaintPot /></g>}
    </svg>
}
