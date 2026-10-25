import Bear from './Bear'
import { ABC_LINES, LETTER_BEAT, LETTER_START, letterAt } from './abcSong'
import { LetterTile } from './bingoScenes'
import { Bob, Living, PopIn, Scene, Sparkle } from './sceneKit'

/**
 * 字母歌的 5 幕动画：前四幕每幕一句，小熊跟着节拍唱，唱到哪个字母，哪块字母牌就弹出来，牌下写着小写；
 * 最后一幕 26 个字母排满，小熊开心地跳。
 */

const FONT = 'Nunito, Arial, sans-serif'
const ALPHABET = ABC_LINES.join('')
const AREA_X = 535
const BEAR_TRANSFORM = 'translate(160 392) scale(0.9)'

/** 5 个以内排一行，再多排两行，上面一行多一个 */
function tileSpots(count: number, gap: number, rowYs: [number, number?]): Array<[number, number]> {
    const rows = count <= 5 ? [count] : [Math.ceil(count / 2), Math.floor(count / 2)]
    const ys = rows.length === 1 ? [rowYs[0]] : [rowYs[0], rowYs[1] ?? rowYs[0]]
    return rows.flatMap((n, row) => Array.from({ length: n }, (_, i): [number, number] => [AREA_X + (i - (n - 1) / 2) * gap, ys[row]]))
}

function LineScene({ line }: { line: number }) {
    const letters = ABC_LINES[line].split('')
    const spots = tileSpots(letters.length, 92, letters.length <= 5 ? [190] : [140, 290])
    return (
        <Scene>
            <Living />
            {letters.map((letter, i) => {
                const [x, y] = spots[i]
                return (
                    <PopIn key={letter} x={x} y={y} begin={letterAt(i + 1) - 0.1}>
                        <LetterTile letter={letter.toUpperCase()} index={ALPHABET.indexOf(letter)} size={72} />
                        <text y={74} textAnchor="middle" fontSize={34} fontWeight="bold" fill="#333F50" fontFamily={FONT}>
                            {letter}
                        </text>
                    </PopIn>
                )
            })}
            <g transform={BEAR_TRANSFORM}>
                <Bob dy={4} dur={LETTER_BEAT}>
                    <Bear
                        mouth="open"
                        armR={70}
                        armRMotion={{ values: [70, 48, 70], dur: LETTER_BEAT, begin: LETTER_START - 0.15, repeat: letters.length }}
                    />
                </Bob>
            </g>
        </Scene>
    )
}

/** Now I know my ABCs：26 块字母牌依次排满，小熊举起双手跳 */
function EndScene() {
    const spots = ALPHABET.split('').map((_, i): [number, number] => {
        const row = Math.floor(i / 7)
        const inRow = row < 3 ? 7 : ALPHABET.length - 21
        return [AREA_X + ((i % 7) - (inRow - 1) / 2) * 64, 110 + row * 72]
    })
    return (
        <Scene>
            <Living />
            {ALPHABET.split('').map((letter, i) => (
                <PopIn key={letter} x={spots[i][0]} y={spots[i][1]} begin={0.2 + i * 0.07}>
                    <LetterTile letter={letter.toUpperCase()} index={i} size={54} />
                </PopIn>
            ))}
            <g transform={BEAR_TRANSFORM}>
                <Bob dy={30} dur={0.5} begin={2.1} repeat={4} bounce>
                    <Bear eyes="happy" mouth="big" armL={150} armR={150} />
                </Bob>
            </g>
            <Sparkle x={300} y={70} begin={2.2} color="#FFD84D" />
            <Sparkle x={760} y={90} begin={2.5} size={1.2} color="#FFD84D" />
            <Sparkle x={250} y={200} begin={2.8} color="#FFD84D" />
        </Scene>
    )
}

export const AbcLine1Scene = () => <LineScene line={0} />
export const AbcLine2Scene = () => <LineScene line={1} />
export const AbcLine3Scene = () => <LineScene line={2} />
export const AbcLine4Scene = () => <LineScene line={3} />
export const AbcEndScene = () => <EndScene />
