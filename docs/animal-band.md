# The animal band

入口：S1 学习地图 → 动物乐队，或 `/theme/animalband`；主题随时可进入。核心动物词为 elephant、octopus，重点句型保留 `I can see an elephant.` 和 `The elephant is gray.`，并用 `I can see an octopus.` 复现相同句式。故事为依据家长提供的词句编写的配套短故事。

| 课程 | 内容 |
|---|---|
| 看故事 | 灰色大象和章鱼登上想象音乐舞台，四幕短故事可以重复播放 |
| 认一认 | 两张动物卡片点读，图形与动画一致 |
| 听一听 | 先听动物名，再听 I can see…，每次从两个图片中选，隐藏文字答案 |
| 一起读 | 指图听示范，再尝试一个词或短句；点图仅记录参与，不表示已开口或独立读词 |
| 涂一涂 | 听 The elephant is gray.，从灰、红、蓝三个颜料中选灰色 |
| 翻一翻 | 四张卡片、两对动物，无倒计时；归为记忆游戏，不代表英语解码能力 |
| 家庭趣味活动 | 和家长重读故事、练新词，交换指图与读词的角色，再轻拍节奏假装小演奏 |

家庭重读可以先停在一幅图，邀请孩子指动物、说 elephant 或 octopus；家长再按需要示范完整句。也可以指实物玩具或纸画，沿用孩子的节奏，不要求一次读完全部句子。

课文、词句音频共用 `src/data/animalBandSpeech.json`；课程在 `src/data/lessons/animalband.ts`，故事索引和点图区域在 `src/components/story/animalBandThings.ts`。大象复用现有动物素材，章鱼、灰色颜料和乐队合照由 `tools/generate_animal_band_images.cjs` 从原生 SVG 组件导出，英文提示音由 `python3 tools/generate_animal_band_audio.py` 生成。故事动画遵循系统减少动态效果的设置。
