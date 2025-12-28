# 音频工具快速参考

## 🚀 快速命令

### 生成所有音频
```bash
cd /home/xp/ax/baby-english/tools
python3 generate_audio.py
```

### 生成单个音频（测试）
```bash
cd /home/xp/ax/baby-english/tools
python3 generate_audio.py "Hello world" test.mp3
```

### 查看音频文件
```bash
cd /home/xp/ax/baby-english
tree public/audio -L 3
```

### 检查文件大小
```bash
cd /home/xp/ax/baby-english
du -sh public/audio/*
```

### 测试音频播放
```bash
# 启动开发服务器
npm run dev

# 访问: http://localhost:5173/audio-test.html
```

## 📝 添加新音频

1. 编辑 `tools/audio-config.json`
2. 在对应类别添加配置
3. 运行 `python3 tools/generate_audio.py`
4. 在 `public/audio-test.html` 测试

## 🔧 工具文件

- `tools/audio-config.json` - 配置文件
- `tools/generate_audio.py` - 生成脚本
- `tools/audio-generator.html` - 浏览器工具
- `tools/README.md` - 详细文档
- `public/audio-test.html` - 测试页面
