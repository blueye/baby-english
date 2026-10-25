# S1 水果主题

- **课程数**: 5 节（第 1 课是课堂同步儿歌，第 2-5 课认 12 种水果）
- **数据**: `src/data/lessons/fruits.ts`
- **最后更新**: 2026-10-16

## 课程结构

学习进度按课程 id 记录，所以儿歌后加进来时没有重排已有课程的 id，只用 `order` 把它排到第一课。主题设为 `alwaysUnlocked`，不等前面的主题学完就能进，方便随课堂复习儿歌。

| 序号 | id | 标题 | 内容 | 关卡 |
|---|---|---|---|---|
| 1 | `s1-fruits-5` | 唱一唱 Song: Are You Hungry? | 儿歌动画，核心词 apple, banana, watermelon, grapes | 1 个故事关，5 幕 |
| 2 | `s1-fruits-1` | 苹果 香蕉 橙子 | apple, banana, orange | 3 个听音选图 + 2 个选择题 |
| 3 | `s1-fruits-2` | 葡萄 西瓜 草莓 | grape, watermelon, strawberry | 同上 |
| 4 | `s1-fruits-3` | 梨 桃子 芒果 | pear, peach, mango | 同上 |
| 5 | `s1-fruits-4` | 奇异果 蓝莓 甜瓜 | kiwi, blueberry, melon | 同上 |

## 儿歌 Are You Hungry?

对应课堂内容：核心词 apple, banana, watermelon, grapes；重点句型 "Are you hungry?" / "Yes, I am." / "I like apples." / "I like bananas." / "Yummy!"。

| 幕 | 台词 | 动画 |
|---|---|---|
| hungry | Are you hungry? Yes, I am! | 小熊捂着肚子咕咕叫，答完后桌上出现一篮水果 |
| apple | Are you hungry? Yes, I am. I like apples. Yummy! | 盘子里放着苹果，小熊伸手指它，苹果飞到嘴边一口口吃掉，说 Yummy! |
| banana | ... I like bananas. Yummy! | 同上，换成香蕉 |
| watermelon | ... I like watermelon. Yummy! | 同上，换成西瓜 |
| grapes | ... I like grapes. Yummy! | 同上，换成葡萄 |

"Are you hungry?" 由老师的声音（en-US-EmmaNeural）问，其余由小熊的声音（en-US-AnaNeural）回答。每句台词从固定时间开始（0 / 1.5 / 3.0 / 4.6 秒），动画在同样的时间弹出气泡、开始吃水果，两边的时间分别写在 `tools/generate_fruits_song_audio.py` 的 `SLOTS` 和 `src/components/story/areYouHungryScenes.tsx` 的 `T`，改一处要同时改另一处。

## 素材

| 素材 | 位置 | 生成方式 |
|---|---|---|
| 水果图片 | `public/images/fruits/*.svg` | 手绘 SVG |
| 第 2-5 课音频 | `public/audio/s1/fruits/{prompt,question,sentence,word}-*.mp3` | `tools/generate_fruits_audio.py`（gTTS） |
| 儿歌音频 | `public/audio/s1/fruits/song-*.mp3` | `tools/generate_fruits_song_audio.py`（edge-tts，需 `pip install -U edge-tts` 和 ffmpeg） |
| 儿歌动画 | `src/components/story/areYouHungryScenes.tsx` | 场景 id `ayh-{词}`，在 `src/components/story/index.ts` 注册 |

`lemon`、`pineapple`、`cherry` 的图片和音频是早期版本第 4 课留下的，现在没有放进水果课程；其中 `lemon.svg` 被字母主题用作 L 的例词。
