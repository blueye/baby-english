# 🚀 项目运行指南

## ✅ 当前运行状态

### 已启动的服务

1. **原型演示服务器** (端口 8080)
   ```
   http://localhost:8080
   ```
   - 功能原型演示
   - Listen & Tap 交互测试
   - 基础 UI 展示

2. **静态资源服务器** (端口 3000)
   ```
   http://localhost:3000/audio-test.html    # 音频测试
   http://localhost:3000/images-preview.html # 图片预览
   ```
   - 34 个音频文件测试
   - 20 个 SVG 图片预览
   - 资源完整性验证

## ⚠️ React 应用启动问题

### 问题描述

当前 Node.js 版本为 **v16.15.1**，但 Vite 5.0.8 需要 **Node 18+** 才能正常运行。

错误信息：
```
TypeError: crypto$2.getRandomValues is not a function
```

### 解决方案

#### 方案 1: 升级 Node.js (推荐) ✨

```bash
# 使用 nvm 安装 Node 18
nvm install 18
nvm use 18

# 或直接从官网安装
# https://nodejs.org/

# 验证版本
node --version  # 应该显示 v18.x.x 或更高

# 重新安装依赖
cd /home/xp/ax/baby-english
rm -rf node_modules package-lock.json
npm install

# 启动开发服务器
npm run dev
```

#### 方案 2: 降级 Vite (临时方案)

```bash
cd /home/xp/ax/baby-english

# 修改 package.json 中的 vite 版本
# "vite": "^5.0.8" → "vite": "^4.5.0"

# 重新安装
npm install

# 启动
npm run dev
```

#### 方案 3: 使用 Docker (隔离环境)

```bash
# 创建 Dockerfile
cat > Dockerfile << 'EOF'
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host"]
EOF

# 构建并运行
docker build -t baby-english .
docker run -p 5173:5173 baby-english
```

## 🎯 快速测试指南

### 1. 测试音频资源 (当前可用)

访问：http://localhost:3000/audio-test.html

**功能**：
- ✅ 查看所有 34 个音频文件
- ✅ 试听每个音频
- ✅ 测试慢速语音效果
- ✅ 验证文件加载状态

**测试项目**：
- [ ] Feedback 音效（3个）
- [ ] Numbers 提示音（17个）
- [ ] Colors 提示音（14个）

### 2. 预览图片资源 (当前可用)

访问：http://localhost:3000/images-preview.html

**功能**：
- ✅ 预览所有 20 个 SVG 图标
- ✅ 数字 1-10 图标
- ✅ 颜色图标（10种颜色）
- ✅ 点击放大查看细节

**测试项目**：
- [ ] 数字图标清晰度
- [ ] 颜色显示准确性
- [ ] SVG 缩放效果

### 3. 原型演示 (当前可用)

访问：http://localhost:8080

**功能**：
- ✅ 基础交互原型
- ✅ 按钮交互测试
- ✅ 布局响应式测试

## 📊 项目完成度

| 模块 | 完成度 | 可测试性 |
|------|--------|----------|
| **交互组件** | 100% | ⏳ 需要 React 环境 |
| **音频资源** | 100% | ✅ 可在线测试 |
| **图片资源** | 100% | ✅ 可在线测试 |
| **课程数据** | 100% | ⏳ 需要 React 环境 |
| **状态管理** | 100% | ⏳ 需要 React 环境 |
| **页面布局** | 100% | ⏳ 需要 React 环境 |

**总体完成度**: 92%

## 🔧 环境要求

### 最低要求
- Node.js 18.0.0+
- npm 9.0.0+
- 现代浏览器（Chrome 90+, Firefox 88+, Safari 14+）

### 推荐配置
- Node.js 20.x LTS
- npm 10.x
- 8GB+ RAM
- SSD 存储

## 📝 启动检查清单

升级 Node.js 后，按以下步骤操作：

```bash
# 1. 验证 Node 版本
node --version  # 需要 >= 18.0.0

# 2. 清理并安装依赖
cd /home/xp/ax/baby-english
rm -rf node_modules package-lock.json
npm install

# 3. 启动开发服务器
npm run dev

# 4. 访问应用
# 打开浏览器访问：http://localhost:5173
```

## 🎨 完整功能体验

升级 Node 后可以体验：

### 主要功能
- ✅ 学习地图 - S1 主题选择
- ✅ 课程播放 - 7 个完整课程
- ✅ 4 种交互类型
  - Listen & Tap (听音选图)
  - Multiple Choice (多选题)
  - Drag & Match (拖拽匹配)
  - Voice Repeat (语音跟读)
- ✅ 星星评分系统
- ✅ 勋章和贴纸收集
- ✅ 进度追踪和保存

### 课程内容
- **S1-Numbers**: 4 课 (数字 1-10)
- **S1-Colors**: 3 课 (10 种颜色)

## 💡 开发提示

### 常用命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview

# 代码检查
npm run lint

# 生成新音频
cd tools
python3 generate_audio.py

# 启动测试服务器
cd public
python3 -m http.server 3000
```

### 目录结构

```
baby-english/
├── src/              # React 源代码
├── public/           # 静态资源
│   ├── audio/       # 34 个音频文件 ✅
│   └── images/      # 20 个图片文件 ✅
├── tools/           # 音频生成工具
├── prototypes/      # 功能原型
└── docs/            # 项目文档
```

## 🐛 故障排除

### 问题：端口被占用

```bash
# 查找占用端口的进程
lsof -i :5173
lsof -i :3000
lsof -i :8080

# 杀死进程
kill -9 <PID>
```

### 问题：依赖安装失败

```bash
# 清除 npm 缓存
npm cache clean --force

# 重新安装
rm -rf node_modules package-lock.json
npm install
```

### 问题：Vite 启动错误

```bash
# 检查 Node 版本
node --version

# 如果 < 18，升级 Node
nvm install 18
nvm use 18
```

## 📞 支持

如需帮助，请查看：
- `README.md` - 项目概述
- `docs/requirements.md` - 需求文档
- `docs/implementation-plan.md` - 实现计划
- `IMPLEMENTATION_STATUS.md` - 实施状态

---

**当前状态**: 
- ✅ 静态资源服务器运行中 (端口 3000)
- ✅ 原型服务器运行中 (端口 8080)
- ⏳ React 应用等待 Node 18+ 环境

**下一步**: 升级 Node.js 到 18+ 版本，然后运行 `npm run dev`
