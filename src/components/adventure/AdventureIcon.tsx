export type AdventureIconName = 'sound' | 'leaf' | 'listen' | 'story' | 'choose' | 'move' | 'talk' | 'home' | 'help' | 'language' | 'sort' | 'order' | 'paint' | 'search' | 'missing' | 'weather' | 'dress' | 'day' | 'serve' | 'kitchen' | 'feelings' | 'locate' | 'photo' | 'ride' | 'party' | 'build'

export default function AdventureIcon({ name, size = 23 }: { name: AdventureIconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, display: 'inline-block', verticalAlign: 'middle' }}>
      {name === 'sound' && <><path d="M4 9h4l5-4v14l-5-4H4Z" /><path d="M17 8a7 7 0 0 1 0 8M20 5a11 11 0 0 1 0 14" /></>}
      {name === 'leaf' && <><path d="M5 17C1 6 11 3 21 3c0 10-4 17-12 15" /><path d="M3 21 16 8M9 15v-5M12 12h5" /></>}
      {name === 'listen' && <><path d="M6 9a6 6 0 1 1 12 0c0 5-5 4-5 8a3 3 0 0 1-6 0M9 9a3 3 0 1 1 6 0c0 2-3 2-3 4" /></>}
      {name === 'story' && <><path d="M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Z" /><path d="M12 6v14" /></>}
      {name === 'choose' && <><path d="m7 9 5-6 5 6M3 9h18l-3 12H6ZM9 13v4m6-4v4" /></>}
      {name === 'move' && <><circle cx="13" cy="4" r="2" /><path d="m5 10 6-2 5 3 5-1M12 8l-2 7-5 5m5-5 6 5m-3-9 3 4 4-1" /></>}
      {name === 'talk' && <><path d="M21 11a8 8 0 0 1-8 8H6l-4 3 2-6a8 8 0 1 1 17-5Z" /><path d="M8 10h8M8 14h5" /></>}
      {name === 'home' && <><path d="m2 11 10-9 10 9M5 9v12h14V9M9 21v-7h6v7" /></>}
      {name === 'help' && <><path d="M8 19H5l-3-7 3-2 4 4m7 5h3l3-7-3-2-4 4M7 11l3-3h5l3 3m-9 3 3 3 4-4M5 18l4 3 3-3m7 0-3 3-3-3" /></>}
      {name === 'language' && <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18M5 6.5h14M5 17.5h14" /></>}
      {name === 'sort' && <><path d="M12 3v7M5 14v-4h14v4M2 15h6v6H2ZM16 15h6v6h-6Z" /></>}
      {name === 'order' && <><path d="M4 4h4v4H4ZM16 16h4v4h-4ZM6 12v6h6M12 6h6v6m-8 4 2 2-2 2M16 10l2 2 2-2" /></>}
      {name === 'paint' && <><path d="M4 14c-4-8 3-14 11-11 8 3 8 11 3 12h-3c-3 0-1 5-5 6-3 0-4-3-6-7Z" /><circle cx="8" cy="7" r="1" /><circle cx="14" cy="6" r="1" /><circle cx="18" cy="10" r="1" /><path d="m4 22 5-9" /></>}
      {name === 'search' && <><circle cx="10" cy="10" r="7" /><path d="m15 15 7 7M7 10h6M10 7v6" /></>}
      {name === 'missing' && <><path d="M7 3h10l4 5v13H3V8Z" /><path d="M9 10a3 3 0 0 1 6 0c0 2-3 2-3 4M12 17h.01" /></>}
      {name === 'weather' && <><circle cx="8" cy="8" r="4" /><path d="M8 1v1M1 8h1m1-5 1 1m9-1-1 1M10 18h9a4 4 0 0 0 0-8 6 6 0 0 0-10 4 2 2 0 0 0 1 4Zm2 3v1m5-1v1" /></>}
      {name === 'dress' && <><path d="m8 3-5 4 3 5 2-2v11h8V10l2 2 3-5-5-4a4 4 0 0 1-8 0Z" /><path d="M12 8v13m3-6h.01M9 15h.01" /></>}
      {name === 'day' && <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2M12 1v1m0 20v1M1 12h1m20 0h1" /></>}
      {name === 'serve' && <><ellipse cx="12" cy="13" rx="6" ry="5" /><path d="M2 2v5q0 4 3 4V2M3.5 11v11M22 2v9h-3V6q0-4 3-4Zm0 9v11" /></>}
      {name === 'kitchen' && <><path d="M6 16V9a4 4 0 0 1 1-8 6 6 0 0 1 10 0 4 4 0 0 1 1 8v7ZM6 20h12M9 9v4m6-4v4" /></>}
      {name === 'feelings' && <><circle cx="12" cy="12" r="9" /><path d="M7 13q5 7 10 0M8 8h.01M16 8h.01" /></>}
      {name === 'locate' && <><path d="m2 10 10-6 10 6-10 6Zm0 0v10l10 3 10-3V10M12 16v7" /><circle cx="12" cy="4" r="3" /></>}
      {name === 'photo' && <><rect x="2" y="3" width="20" height="18" rx="3" /><circle cx="8" cy="9" r="2" /><path d="m4 18 5-5 4 3 4-7 4 9" /></>}
      {name === 'ride' && <><rect x="3" y="3" width="18" height="16" rx="4" /><path d="M3 11h18M7 19v3m10-3v3M7 15h.01M17 15h.01M8 6h8" /></>}
      {name === 'party' && <><path d="M4 22h16V12H4Zm-2-10h20M8 8V4m4 4V2m4 6V4M4 16q4 4 8 0 4 4 8 0" /></>}
      {name === 'build' && <><circle cx="6" cy="17" r="4" /><path d="M14 13h8v8h-8ZM12 2l5 8H7Z" /></>}
    </svg>
  )
}
