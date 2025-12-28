# 音频资源生成工具

本目录包含用于生成 Baby English 课程音频文件的工具。

## 📁 文件说明

- **`audio-config.json`** - 音频配置文件，包含所有需要生成的音频文件定义
- **`audio-generator.html`** - 基于浏览器的音频生成工具（推荐）
- **`generate_audio.py`** - Python 脚本音频生成工具（需要 gTTS）

## 🚀 快速开始

### 方法一：浏览器工具（推荐）✨

1. **打开生成器**
   ```bash
   # 在浏览器中打开
   open tools/audio-generator.html
   # 或者使用 VS Code Live Server
   ```

2. **配置 TTS 设置**
   - 选择合适的英文语音（推荐 Google US English Female）
   - 调整语速：0.8（适合儿童学习）
   - 调整音调：1.2（更加生动活泼）

3. **生成音频**
   - 点击 "试听" 按钮预览效果
   - 点击 "生成" 按钮生成单个文件
   - 或点击 "生成所有XXX音频" 批量生成整个类别

4. **下载文件**
   - 单个文件会自动下载
   - 点击 "下载所有已生成的音频" 批量下载
   - 将下载的文件放到 `public/audio/` 对应目录

**注意**：浏览器生成的文件格式为 `.webm`，需要重命名为 `.mp3` 或更新代码中的路径。

### 方法二：Python 脚本

1. **安装依赖**
   ```bash
   pip install gtts
   ```

2. **生成所有音频文件**
   ```bash
   cd tools
   python generate_audio.py
   ```

3. **生成单个文件（测试）**
   ```bash
   python generate_audio.py "Hello world" test.mp3
   ```

4. **查看帮助**
   ```bash
   python generate_audio.py --help
   ```

## 📂 音频文件结构

生成的音频文件会按以下结构放置：

```
public/
└── audio/
    ├── feedback/
    │   ├── correct.mp3       - "Great job! Well done!"
    │   ├── try-again.mp3     - "Try again! You can do it!"
    │   └── excellent.mp3     - "Excellent! Perfect!"
    ├── s1/
    │   ├── numbers/
    │   │   ├── prompt-one.mp3    - "Click on number one"
    │   │   ├── prompt-two.mp3    - "Click on number two"
    │   │   ├── prompt-three.mp3  - "Click on number three"
    │   │   ├── ...
    │   │   ├── say-one.mp3       - "one"
    │   │   ├── say-two.mp3       - "two"
    │   │   └── ...
    │   └── colors/
    │       ├── prompt-red.mp3    - "Click on the red color"
    │       ├── prompt-blue.mp3   - "Click on the blue color"
    │       ├── ...
    │       ├── say-red.mp3       - "red"
    │       └── ...
```

## 🎯 音频配置

### 当前配置的音频文件

| 类别 | 数量 | 说明 |
|------|------|------|
| feedback | 3 | 反馈音效（正确、重试、优秀）|
| numbers | 17 | 数字主题音频（1-10 + 复习题）|
| colors | 14 | 颜色主题音频（8种颜色 + 复习题）|
| **总计** | **34** | **所有基础课程音频** |

### 添加新音频

编辑 `audio-config.json`，在对应类别中添加：

```json
{
  "filename": "new-audio.mp3",
  "text": "The text to speak",
  "path": "/audio/category/new-audio.mp3"
}
```

## 🎨 TTS 设置说明

### 推荐设置（儿童友好）

```json
{
  "language": "en-US",
  "rate": 0.7,      // 语速：0.7 = 较慢，非常适合3-6岁儿童学习
  "pitch": 1.1,     // 音调：1.1 = 温和自然，更加亲切友好
  "voice": "Google US English Female"
}
```

### 参数说明

- **rate（语速）**
  - 范围：0.5 - 2.0
  - 推荐：0.6 - 0.8（3-6岁儿童学习）
  - 0.7 = 比正常速度慢30%，清晰易懂
  - 1.0 = 正常速度

- **pitch（音调）**
  - 范围：0 - 2.0
  - 推荐：1.0 - 1.2（温和友好）
  - 1.1 = 轻柔自然的女性音色
  - 1.0 = 正常音调

- **voice（语音）**
  - 推荐：Google US English Female
  - 备选：Microsoft Zira (US), Apple Samantha (US)

## 🔧 故障排除

### 浏览器工具问题

**Q: 听不到声音？**
- 检查浏览器是否允许自动播放
- 检查音量设置
- 尝试点击"试听"按钮手动播放

**Q: 下载的文件无法播放？**
- 浏览器生成的是 `.webm` 格式
- 使用 ffmpeg 转换：`ffmpeg -i input.webm output.mp3`
- 或更新代码支持 `.webm` 格式

**Q: 某些语音不可用？**
- 不同浏览器提供的语音不同
- Chrome 提供最多的 TTS 语音
- 尝试在线 Google TTS API（需要 API key）

### Python 脚本问题

**Q: gTTS 安装失败？**
```bash
# 使用国内镜像
pip install gtts -i https://pypi.tuna.tsinghua.edu.cn/simple
```

**Q: 生成的音频质量不好？**
- gTTS 使用 Google TTS API，质量已经较好
- 如需专业音质，考虑使用：
  - Amazon Polly
  - Microsoft Azure TTS
  - Google Cloud Text-to-Speech

**Q: 网络连接问题？**
- gTTS 需要联网访问 Google API
- 确保网络连接正常
- 考虑使用代理

## 🎵 替代方案

### 专业 TTS 服务

如需更高质量的音频，可使用：

1. **Amazon Polly**
   - 多种神经网络语音
   - 儿童友好的语音选项
   - 按字符收费

2. **Microsoft Azure TTS**
   - Neural TTS 质量优秀
   - 支持 SSML 控制
   - 免费层：500万字符/月

3. **Google Cloud TTS**
   - WaveNet 和 Neural2 语音
   - 高度自然的语音
   - 免费层：400万字符/月

4. **ElevenLabs**
   - AI 生成语音
   - 极高的自然度
   - 可克隆特定声音

### 录制真人音频

对于最佳学习效果，建议：
- 找英语母语者录制
- 使用专业录音设备
- 保持一致的语速和音调
- 后期处理去噪和标准化音量

## 📝 使用清单

- [ ] 安装必要工具（浏览器或 Python + gTTS）
- [ ] 配置 TTS 设置（语速 0.8，音调 1.2）
- [ ] 生成反馈音效（3个文件）
- [ ] 生成数字音频（17个文件）
- [ ] 生成颜色音频（14个文件）
- [ ] 测试音频播放效果
- [ ] 根据需要调整配置
- [ ] 为新课程添加更多音频

## 🚀 下一步

1. **添加更多主题音频**
   - Animals（动物）
   - Farm（农场）
   - Fruits（水果）

2. **优化音频质量**
   - 使用专业 TTS 服务
   - 或录制真人音频

3. **添加音效**
   - 按钮点击音效
   - 正确/错误音效
   - 奖励解锁音效

4. **实现音频预加载**
   - 优化加载性能
   - 减少播放延迟
