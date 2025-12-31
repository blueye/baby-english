# 需要生成的音频文件

## S1 Colors - 缺失的音频文件

以下音频文件需要使用 `tools/audio-generator.html` 生成：

### 1. prompt-brown.mp3 ⚠️ 高优先级
- **路径**: `/audio/s1/colors/prompt-brown.mp3`
- **文本**: "Click on the brown color"
- **用途**: 点击棕色的提示音（s1-colors-2 lesson 需要）

### 2. say-green.mp3
- **路径**: `/audio/s1/colors/say-green.mp3`
- **文本**: "green"
- **用途**: 跟读练习 - 绿色

### 3. say-orange.mp3
- **路径**: `/audio/s1/colors/say-orange.mp3`
- **文本**: "orange"
- **用途**: 跟读练习 - 橙色

### 4. say-purple.mp3
- **路径**: `/audio/s1/colors/say-purple.mp3`
- **文本**: "purple"
- **用途**: 跟读练习 - 紫色

### 5. say-brown.mp3
- **路径**: `/audio/s1/colors/say-brown.mp3`
- **文本**: "brown"
- **用途**: 跟读练习 - 棕色

## 生成步骤

1. 在浏览器中打开 `tools/audio-generator.html`
2. 在 Colors 分类下找到这些文件
3. 逐个点击"生成"按钮
4. 下载生成的音频文件
5. 将文件放到 `public/audio/s1/colors/` 目录下

## TTS 设置建议

- **语速**: 0.7（适合儿童学习）
- **音调**: 1.1（温和友好）
- **语音**: Google US English Female

## 已完成的更新

### 第一次更新 ✅
- ✅ `src/data/lessons.ts` - 已更新课程配置
  - 添加了 s1-colors-1 的 stage-3（点击黄色）
  - 修正了 s1-colors-1 的 voice-repeat 音频路径（改为 say-yellow.mp3）
  - 更新了 s1-colors-2，添加了 green, orange, purple, brown 四个颜色的课程
- ✅ `tools/audio-config.json` - 已添加缺失的音频配置

### 第二次更新 ✅
- ✅ `src/data/lessons.ts` - 修复了4个问题：
  1. 添加了棕色提示的音频反馈（s1-colors-2 stage-4）
  2. 修正了 s1-colors-3 的 voice-repeat 音频（改为 say-red.mp3，只读 Red）
  3. 在 s1-numbers-3 的拖动阶段添加了数字 10
- ✅ `src/components/interactions/DragMatch.tsx` - 缩小了拖动卡片的大小：
  - 边框从 border-4 改为 border-3
  - 圆角从 rounded-3xl 改为 rounded-2xl
  - 内边距从 p-6 改为 px-4 py-3
  - 最小高度从 min-h-[100px] 改为 min-h-[70px]
### 第三次更新 ✅
- ✅ `src/data/lessons.ts` - 修正了 s1-numbers-2 的 voice-repeat 音频路径（改为 say-six.mp3）
- ✅ `tools/audio-config.json` - 添加了 say-four, say-five, say-six 的音频配置
- ✅ **已生成音频文件**:
  - `public/audio/s1/numbers/say-six.mp3` - "six" (9.6KB)
  - `public/audio/s1/colors/prompt-brown.mp3` - "Click on the brown color" (18KB)

### 第四次更新 - Farm Theme ✅ (Dec 31, 2025)
- ✅ **Farm Lessons Created**: 添加了3个农场主题课程到 `src/data/lessons.ts`
  - `s1-farm-1`: Cow, Pig, Sheep (6 stages)
  - `s1-farm-2`: Horse, Chicken, Duck (7 stages)
  - `s1-farm-3`: Animal Sounds - Moo, Oink, Baa (8 stages)
- ✅ **Farm Images Created**: 6个农场动物 SVG 图片
  - `/public/images/farm/cow.svg` 🐄
  - `/public/images/farm/pig.svg` 🐷
  - `/public/images/farm/sheep.svg` 🐑
  - `/public/images/farm/horse.svg` 🐴
  - `/public/images/farm/chicken.svg` 🐔
  - `/public/images/farm/duck.svg` 🦆
- ✅ **Farm Audio Files Generated**: 使用 `generate_farm_audio.py` 生成了全部 20 个音频文件
  - All files located in `/public/audio/s1/farm/`
  - Total size: ~400KB
  - Generated with gTTS (slow speech, child-friendly)
- ✅ **Audio Configuration**: 已添加到 `tools/audio-config.json`
- ✅ **Documentation**: 
  - Created `/public/audio/s1/farm/README.md` - Audio file documentation
  - Created `FARM_IMPLEMENTATION_SUMMARY.md` - Complete implementation summary
  - Created `/public/farm-preview.html` - Visual preview page

## Farm Theme Audio Files (All Generated ✅)

### Lesson 1 Audio (6 files)
1. ✅ `prompt-cow.mp3` - "Click on the cow" (13KB)
2. ✅ `prompt-pig.mp3` - "Click on the pig" (13KB)
3. ✅ `prompt-sheep.mp3` - "Click on the sheep" (14KB)
4. ✅ `which-pig.mp3` - "Which one is the pig?" (17KB)
5. ✅ `drag-animals-prompt.mp3` - "Drag the words to match the animals" (25KB)
6. ✅ `lesson1-voice-prompt.mp3` - "Repeat after me: Cow, Pig, Sheep" (39KB)

### Lesson 2 Audio (7 files)
7. ✅ `prompt-horse.mp3` - "Click on the horse" (14KB)
8. ✅ `prompt-chicken.mp3` - "Click on the chicken" (14KB)
9. ✅ `prompt-duck.mp3` - "Click on the duck" (12KB)
10. ✅ `which-chicken.mp3` - "Which one is the chicken?" (18KB)
11. ✅ `find-duck.mp3` - "Find the duck" (11KB)
12. ✅ `lesson2-voice-prompt.mp3` - "Repeat after me: Horse, Chicken, Duck" (39KB)

### Lesson 3 Audio (7 files)
13. ✅ `sound-moo.mp3` - "Listen! Moo moo. What animal makes this sound?" (45KB)
14. ✅ `sound-oink.mp3` - "Listen! Oink oink. What animal makes this sound?" (46KB)
15. ✅ `sound-baa.mp3` - "Listen! Baa baa. What animal makes this sound?" (45KB)
16. ✅ `what-cow-say.mp3` - "What does the cow say?" (18KB)
17. ✅ `what-pig-say.mp3` - "What does the pig say?" (18KB)
18. ✅ `match-sounds-prompt.mp3` - "Match the animals to their sounds" (25KB)
19. ✅ `whats-on-farm.mp3` - "What's on the farm?" (15KB)
20. ✅ `lesson3-voice-prompt.mp3` - "Repeat the animal sounds: Moo, Oink, Baa" (41KB)

**Total**: 20/20 files ✅ | ~450KB total

## Next Steps

### High Priority
- [ ] Test Farm lessons in React app (verify all interactions work)
- [ ] Replace emoji SVG images with professional child-friendly illustrations
- [ ] Verify Farm theme appears in Learning Map

### Medium Priority  
- [ ] Generate remaining Colors audio files (say-green, say-orange, say-purple, say-brown)
- [ ] Add more themes: Fruits, Social, Family (see requirements.md)
- [ ] Create Farm Lesson 4 as comprehensive review

### Low Priority
- [ ] Optimize audio file sizes if needed
- [ ] Add background music for lessons
- [ ] Create theme-specific sound effects
