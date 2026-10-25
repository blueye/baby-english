/**
 * 字母歌 "ABC Song" 的分句和节拍，动画（abcScenes.tsx）和音频（tools/generate_letters_song_audio.py）共用。
 * 每句一幕，第 k 个字母在 LETTER_START + (k - 1) * LETTER_BEAT 读出，同时字母牌弹出来；
 * 最后一幕是 "Now I know my ABCs. Next time won't you sing with me?"。
 */

export const ABC_LINES = ['abcdefg', 'hijklmnop', 'qrstuv', 'wxyz']
export const LETTER_START = 0.5
export const LETTER_BEAT = 0.6
export const letterAt = (k: number) => LETTER_START + (k - 1) * LETTER_BEAT
