/**
 * 捉迷藏主题（课堂儿歌 "Can You Find a Cat?"）的共用数据：四种动物、三个房间、儿歌台词、
 * 动物在每个房间里的位置，以及"找一找"房子剖面图的布局。
 * 房间（houseRooms.tsx）、儿歌动画（canYouFindACatScenes.tsx）、图片（tools/house-cards.tsx）、
 * 音频（tools/generate_house_audio.py）和关卡（src/data/lessons/house.ts）都从这里取。
 */

export const ANIMALS = ['cat', 'dog', 'bird', 'fish'] as const
export type Animal = (typeof ANIMALS)[number]

export const ROOMS = ['bathroom', 'kitchen', 'bedroom'] as const
export type Room = (typeof ROOMS)[number]

export const ANIMAL_ZH: Record<Animal, string> = { cat: '小猫', dog: '小狗', bird: '小鸟', fish: '小鱼' }
export const ROOM_ZH: Record<Room, string> = { bathroom: '卫生间', kitchen: '厨房', bedroom: '卧室' }

/** "The fish is in the kitchen." */
export const inRoomLine = (animal: Animal, room: Room) => `The ${animal} is in the ${room}.`

export interface Verse {
    animal: Animal
    room: Room
    /** 动物的叫声，小熊找到它后学一声 */
    sound: string
    soundZh: string
}

/**
 * 儿歌每段：老师问 "Can you find a cat?"，小熊找 "Where is the cat?"，找到了 "The cat is in the bedroom!"，再学一声叫。
 * 英文要与 tools/generate_house_audio.py 的 SONG 一致。
 */
export const VERSES: Verse[] = [
    { animal: 'cat', room: 'bedroom', sound: 'Meow!', soundZh: '喵!' },
    { animal: 'dog', room: 'bathroom', sound: 'Woof, woof!', soundZh: '汪汪!' },
    { animal: 'fish', room: 'kitchen', sound: 'Blub, blub!', soundZh: '咕噜咕噜!' },
    { animal: 'bird', room: 'bedroom', sound: 'Tweet, tweet!', soundZh: '叽叽!' },
]

export function verseLines({ animal, room, sound }: Verse): string[] {
    return [`Can you find a ${animal}?`, `Where is the ${animal}?`, `The ${animal} is in the ${room}!`, sound]
}

/** 最后一幕：四只动物都找到了 */
export const FINALE_LINES = ['Can you find them all?', 'Yes, I can!', 'Cat, dog, fish and bird!']

/** 房间场景画布，与 sceneKit 的 Scene 相同，地面从 y = 340 开始 */
export const ROOM_WIDTH = 800
export const ROOM_HEIGHT = 450

/**
 * 动物在房间场景里的位置：原点同 Pets.tsx（脚底中间，鱼是鱼缸底部中间），scale 为缩放。
 * 同一个房间里四只动物的位置互不重叠，任意几只放在一起都行。
 */
export const PLACE: Record<Room, Record<Animal, { x: number; y: number; scale: number }>> = {
    bedroom: {
        cat: { x: 470, y: 300, scale: 0.85 },
        dog: { x: 600, y: 436, scale: 0.8 },
        bird: { x: 646, y: 280, scale: 0.75 },
        fish: { x: 318, y: 290, scale: 0.65 },
    },
    bathroom: {
        cat: { x: 330, y: 266, scale: 0.62 },
        dog: { x: 560, y: 330, scale: 0.9 },
        bird: { x: 676, y: 262, scale: 0.65 },
        fish: { x: 420, y: 436, scale: 0.65 },
    },
    kitchen: {
        cat: { x: 540, y: 436, scale: 0.8 },
        dog: { x: 380, y: 436, scale: 0.85 },
        bird: { x: 640, y: 100, scale: 0.7 },
        fish: { x: 420, y: 230, scale: 0.8 },
    },
}

/** 动物外框相对原点的中心和半宽半高（scale 为 1 时），用来算点击框 */
export const ANIMAL_BOX: Record<Animal, { cx: number; cy: number; hw: number; hh: number }> = {
    cat: { cx: 12, cy: -76, hw: 60, hh: 78 },
    dog: { cx: 8, cy: -71, hw: 62, hh: 74 },
    bird: { cx: 0, cy: -62, hw: 46, hh: 64 },
    fish: { cx: 0, cy: -54, hw: 56, hh: 56 },
}

// ===== 房子剖面图（"找一找"关卡）=====

export const HOUSE_WIDTH = 800
export const HOUSE_HEIGHT = 600
/** 每个房间按 800 x 450 的场景画好，缩小放进房子的一格 */
export const HOUSE_ROOM_SCALE = 0.45
/** 房子里的动物比房间场景里放大一些，孩子才点得中 */
export const HOUSE_ANIMAL_BOOST = 1.5

export type HouseRoom = Room | 'living'

/** 每一格的左上角：楼上卧室和卫生间，楼下厨房和客厅（客厅是小熊找东西的地方，不考） */
export const HOUSE_ROOMS: Record<HouseRoom, { x: number; y: number }> = {
    bedroom: { x: 40, y: 130 },
    bathroom: { x: 400, y: 130 },
    kitchen: { x: 40, y: 350 },
    living: { x: 400, y: 350 },
}

/** "找一找"的两种藏法：第一种同儿歌，第二种同课后的家庭活动（小猫在卫生间、小狗在厨房） */
export const HOUSE_LAYOUTS: Array<Record<Animal, Room>> = [
    { cat: 'bedroom', dog: 'bathroom', bird: 'bedroom', fish: 'kitchen' },
    { cat: 'bathroom', dog: 'kitchen', bird: 'kitchen', fish: 'bedroom' },
]

/** 动物在房子图里的原点和缩放 */
export function housePlace(animal: Animal, room: Room): { x: number; y: number; scale: number } {
    const { x, y, scale } = PLACE[room][animal]
    const cell = HOUSE_ROOMS[room]
    return { x: cell.x + x * HOUSE_ROOM_SCALE, y: cell.y + y * HOUSE_ROOM_SCALE, scale: scale * HOUSE_ROOM_SCALE * HOUSE_ANIMAL_BOOST }
}

/** 房子图里某只动物的点击框，按图片宽高的百分比给出；四周多留一点，方便小手点 */
export function houseHotspot(animal: Animal, room: Room): { x: number; y: number; w: number; h: number } {
    const { x, y, scale } = housePlace(animal, room)
    const box = ANIMAL_BOX[animal]
    const hw = box.hw * scale * 1.15
    const hh = box.hh * scale * 1.15
    const cx = x + box.cx * scale
    const cy = y + box.cy * scale
    return {
        x: ((cx - hw) / HOUSE_WIDTH) * 100,
        y: ((cy - hh) / HOUSE_HEIGHT) * 100,
        w: ((hw * 2) / HOUSE_WIDTH) * 100,
        h: ((hh * 2) / HOUSE_HEIGHT) * 100,
    }
}

/** "说一说"看图选句子的几张图：前两张是课上的重点句，中间两张是家庭活动里的藏法 */
export const SAY_ROUNDS: Array<{ animal: Animal; room: Room }> = [
    { animal: 'fish', room: 'kitchen' },
    { animal: 'dog', room: 'bathroom' },
    { animal: 'cat', room: 'bathroom' },
    { animal: 'dog', room: 'kitchen' },
    { animal: 'bird', room: 'bedroom' },
    { animal: 'cat', room: 'bedroom' },
]
