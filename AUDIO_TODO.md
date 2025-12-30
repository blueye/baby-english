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
