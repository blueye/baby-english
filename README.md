# 🎓 Baby English - 幼儿园宝宝分级互动英语学习网站

> 为 3-6 岁幼儿打造的分级英语学习体验  
> 通过游戏化、可视化的互动方式建立英语语感与基础口语表达

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5+-646CFF?logo=vite)](https://vitejs.dev/)

---

## 📋 项目简介

Baby English 是一个专为幼儿园宝宝设计的分级英语学习网站（儿童端）。项目采用现代化的前端技术栈，提供流畅、有趣、儿童友好的学习体验。

### 🎯 核心特性

- **🎮 游戏化学习** - 通过互动关卡和即时反馈激发学习兴趣
- **📊 分级体系** - S1（启蒙）→ S2（提升）→ S3（进阶）渐进式学习路径
- **🎨 儿童友好设计** - 大按钮、明亮色彩、流畅动画
- **🎤 多模态交互** - 听力识别、多选题、拖拽匹配、语音应答
- **🏆 激励系统** - 积分、星星、勋章、贴纸收集
- **📱 响应式设计** - 完美适配桌面、平板、手机

### 🎓 学习内容

**S1 级别（10 个主题）**:
- 🔢 Numbers（数字）
- 🎨 Colors（颜色）
- 🐱 Animals（动物）
- 🚜 Farm（农场）
- 🍎 Fruits（水果）
- 👋 Social（社交）
- 👨‍👩‍👧 Family（家庭）
- 💪 Body（身体）
- 📚 Things（物品）
- 🚗 Vehicles（交通工具）

### 📌 近期更新 (2026-01-01)
- 已完成 **18 门 S1 课程**：Numbers(4) + Colors(3) + Animals(4) + Farm(3) + Fruits(4)。
- 课程数据按主题拆分至 `src/data/lessons/*`，由 `src/data/lessons.ts` 聚合导出 `getLessonById` 等方法，保证原有 API 不变。
- 学习地图与课程页面已使用聚合数据源。

---

## 🏗️ 技术架构

### 核心技术栈

```
前端框架:    React 18+
类型系统:    TypeScript 5+
构建工具:    Vite 5+
状态管理:    Redux Toolkit / Zustand
路由:        React Router 6+
样式方案:    Tailwind CSS + Framer Motion
音频处理:    Howler.js
语音识别:    Web Speech API
动画:        Lottie (lottie-react)
```

### 推荐的依赖

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "typescript": "^5.3.0",
    "@reduxjs/toolkit": "^2.0.0",
    "framer-motion": "^10.16.0",
    "howler": "^2.2.4",
    "lottie-react": "^2.4.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.2.0",
    "vite": "^5.0.0",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}
```

---

## 📁 目录结构

```
baby-english/
│
├── docs/                                   # 📚 完整设计文档
│   ├── requirements.md                     # ⭐ 产品需求文档（PRD）
│   ├── implementation-plan.md              # 🚀 开发实施计划
│   └── s1-numbers-lesson1-script.md        # 📝 S1 第一课完整脚本
│
├── prototypes/                             # 🎨 HTML 交互原型
│   ├── index.html                          # 主页面
│   ├── styles.css                          # 样式表
│   ├── app.js                              # 交互逻辑
│   └── README.md                           # 原型使用说明
│
├── src/                                    # 💻 源代码（待创建）
│   ├── components/                         # React 组件
│   │   ├── common/                         # 通用组件
│   │   │   ├── Button/                     # 儿童友好按钮
│   │   │   ├── Card/                       # 卡片组件
│   │   │   ├── ProgressBar/                # 进度条
│   │   │   └── Modal/                      # 弹窗
│   │   ├── interactions/                   # 交互组件
│   │   │   ├── ListenTap/                  # 听力识别
│   │   │   ├── MultipleChoice/             # 多选题
│   │   │   ├── DragMatch/                  # 拖拽匹配
│   │   │   └── VoiceRepeat/                # 语音应答
│   │   └── layouts/                        # 布局组件
│   │       ├── Header/                     # 顶部导航
│   │       └── PageLayout/                 # 页面布局
│   │
│   ├── pages/                              # 页面
│   │   ├── Home/                           # 首页
│   │   ├── Map/                            # 学习地图
│   │   ├── Lesson/                         # 课程学习
│   │   ├── Rewards/                        # 奖励屋
│   │   └── Review/                         # 复习岛
│   │
│   ├── store/                              # 状态管理
│   │   ├── slices/                         # Redux Slices
│   │   │   ├── userSlice.ts                # 用户进度
│   │   │   ├── lessonSlice.ts              # 课程状态
│   │   │   └── rewardSlice.ts              # 奖励系统
│   │   └── store.ts                        # Store 配置
│   │
│   ├── services/                           # 服务层
│   │   ├── audioService.ts                 # 音频管理
│   │   ├── speechService.ts                # 语音识别
│   │   ├── lessonLoader.ts                 # 课程加载器
│   │   └── storageService.ts               # 本地存储
│   │
│   ├── types/                              # TypeScript 类型
│   │   ├── lesson.types.ts                 # 课程类型
│   │   ├── user.types.ts                   # 用户类型
│   │   └── reward.types.ts                 # 奖励类型
│   │
│   ├── utils/                              # 工具函数
│   │   ├── animations.ts                   # 动画工具
│   │   ├── validation.ts                   # 验证工具
│   │   └── constants.ts                    # 常量定义
│   │
│   ├── assets/                             # 静态资源
│   │   ├── images/                         # 图片
│   │   ├── audio/                          # 音频
│   │   └── animations/                     # Lottie 动画
│   │
│   ├── styles/                             # 全局样式
│   │   ├── globals.css                     # 全局样式
│   │   └── tailwind.config.js              # Tailwind 配置
│   │
│   ├── App.tsx                             # 根组件
│   ├── main.tsx                            # 入口文件
│   └── vite-env.d.ts                       # Vite 类型声明
│
├── public/                                 # 公共资源（待创建）
│   ├── content/                            # 课程配置
│   │   └── lessons/                        # 课程 JSON
│   │       ├── s1-numbers-n1.json
│   │       ├── s1-numbers-n2.json
│   │       └── ...
│   ├── images/                             # 图片资源
│   ├── audio/                              # 音频资源
│   └── animations/                         # 动画资源
│
├── tests/                                  # 测试文件（待创建）
│   ├── unit/                               # 单元测试
│   └── e2e/                                # 端到端测试
│
├── AI_INSTRUCTIONS.md                      # 🤖 AI 开发指引
├── README.md                               # 📖 本文档
├── package.json                            # 项目配置（待创建）
├── tsconfig.json                           # TypeScript 配置（待创建）
├── vite.config.ts                          # Vite 配置（待创建）
└── .gitignore                              # Git 忽略文件
```

### 当前关键目录（已实现）

```
src/data/
├── lessons/           # 按主题拆分的课程数据
│   ├── numbers.ts
│   ├── colors.ts
│   ├── animals.ts
│   ├── farm.ts
│   └── fruits.ts
├── lessons.ts         # 聚合入口 (getLessonById/getAllLessons/getLessonsByTheme)
└── rewards.ts         # 勋章与贴纸配置
```

---

## 📚 文档功能说明

### 核心设计文档（`docs/`）

#### 1. `requirements.md` - 产品需求文档 ⭐⭐⭐⭐⭐

**最重要的文档**，包含完整的产品设计规格：

- **第 1-3 章**: 背景、目标、用户场景
- **第 4 章**: S1-S3 分级体系设计
- **第 5 章**: 页面架构（首页/地图/课程/奖励/复习）
- **第 6 章**: S1 完整课程内容体系（10 个主题）
- **第 7 章**: 4 种核心交互模式详细设计 ⚠️ **开发必读**
  - 7.1 听力识别（Listen & Tap）
  - 7.2 多选题（Listen/Read & Choose）
  - 7.3 拖拽匹配（Drag & Match）
  - 7.4 语音应答（Speak Back）
- **第 8 章**: 激励系统（积分/星星/勋章/贴纸）
- **第 9 章**: UX 与交互细节规范
- **第 10 章**: 技术与体验指引

**何时参考**: 实现任何功能前必读

---

#### 2. `implementation-plan.md` - 开发实施计划 ⭐⭐⭐⭐

提供详细的开发路线图：

- **技术栈建议**: React + TypeScript + Vite 完整配置
- **数据结构设计**: 课程配置 JSON Schema、TypeScript 接口
- **4 个开发阶段**: 10 周详细计划
- **资源命名规范**: 音频、图片、动画的命名约定
- **成功指标**: D1 留存、7日活跃、完课率

**何时参考**: 
- 项目初始化时
- 设计数据结构时
- 规划开发优先级时

---

#### 3. `s1-numbers-lesson1-script.md` - S1 第一课完整脚本 ⭐⭐⭐⭐

Numbers Lesson 1 的完整实现指南：

- **7 个学习阶段**: 从开场到结算的详细流程
- **每道题的设计**: 音频文案、图片需求、反馈机制
- **资源清单**: 27 个音频文件、19 个图片文件
- **可用配置**: 900+ 行 JSON Schema（可直接使用）

**何时参考**:
- 实现第一个课程时
- 制作音频/图片资源时
- 作为其他课程的模板

---

### 交互原型（`prototypes/`）

#### HTML/CSS/JavaScript 可运行原型

- **5 个完整页面**: 首页、地图、课程、交互、奖励
- **听力识别完整流程**: 包括容错机制、粒子效果
- **儿童友好设计**: 大按钮、流畅动画、即时反馈
- **响应式布局**: 自动适配各种屏幕

**如何使用**:
```bash
cd prototypes
python3 -m http.server 8080
# 访问 http://localhost:8080
```

**何时参考**:
- 实现 UI 组件时复用样式
- 理解交互流程时体验原型
- 复制动画和布局代码

---

### AI 开发指引（`AI_INSTRUCTIONS.md`）

专门为 AI 编程助手准备的文档：

- **文档功能速查**: 快速了解每个文档的作用
- **代码规范示例**: ✅ 正确 vs ❌ 错误对比
- **快速查找表**: S1 主题列表、交互类型、页面架构
- **常见错误避免**: 具体的反模式和最佳实践
- **90 分钟学习路径**: 快速上手项目

**何时参考**: 
- 第一次接触项目时
- 开始新功能开发前
- 遇到设计疑问时

---

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone <repository-url>
cd baby-english
```

### 2. 安装依赖（待项目初始化后）

```bash
npm install
# 或
yarn install
```

### 3. 启动开发服务器

```bash
npm run dev
# 或
yarn dev
```

### 4. 查看交互原型

```bash
cd prototypes
python3 -m http.server 8080
# 访问 http://localhost:8080
```

### 5. 打包与部署

`python3 tools/package_source.py` 把代码和资源打成 zip（不含 `.git`、`node_modules`），在别的机器上解压、安装依赖和运行的步骤见 [docs/deployment.md](docs/deployment.md)。

---

## 🎨 设计规范（核心）

基于 `requirements.md` 第 9 章的 UX 规范：

### 按钮规范
- ✅ 最小尺寸: `≥ 56dp`（触摸友好）
- ✅ 圆角: `≥ 12px`
- ✅ 间距: `≥ 24px`（防误触）

### 动画规范
- ✅ 时长: `300-600ms`（快速反馈）
- ✅ 缓动: `ease-out`（自然流畅）
- ✅ 帧率: `≥ 30fps`

### 色彩规范
- ✅ 正确反馈: 绿色/金色 `#4CAF50`, `#FFD93D`
- ✅ 错误反馈: 轻抖动，不用强烈红色
- ✅ 主色调: 明亮温暖（黄/橙/绿）

### 容错机制
- ✅ 2 次错误: 给提示（高亮正确答案）
- ✅ 4 次错误: 自动通过（给 1 星）
- ✅ 语音关卡: 可跳过，不阻塞

---

## 📊 课程数据结构

基于 `implementation-plan.md` 的 JSON Schema：

```typescript
// 课程配置类型
interface LessonConfig {
  id: string;                    // 如: "s1-numbers-n1"
  level: 'S1' | 'S2' | 'S3';
  theme: string;                 // 如: "Numbers"
  title: string;
  targetWords: string[];
  targetPhrases: string[];
  stages: LessonStage[];
  reward: RewardConfig;
}

// 学习阶段类型
interface LessonStage {
  id: string;
  type: 'listen-tap' | 'multiple-choice' | 'drag-match' | 'voice-repeat';
  prompt?: string;
  promptAudio?: string;
  options?: StageOption[];
  feedback?: FeedbackConfig;
}

// 用户进度类型
interface UserProgress {
  userId: string;
  currentLevel: 'S1' | 'S2' | 'S3';
  totalCoins: number;
  continuousDays: number;
  lessonsCompleted: LessonRecord[];
  badges: BadgeRecord[];
  stickers: StickerRecord[];
}
```

完整的类型定义请参考 `implementation-plan.md` 的数据结构章节。

---

## 🎯 开发优先级

### Phase 1: 基础架构（Week 1-2）
- [ ] 初始化 Vite + React + TypeScript 项目
- [ ] 配置 Tailwind CSS + Framer Motion
- [ ] 实现通用 UI 组件（Button, Card, ProgressBar）
- [ ] 实现路由结构（5 个页面）
- [ ] 完成听力识别交互组件

### Phase 2: S1 课程内容（Week 3-5）
- [ ] 实现课程加载器（JSON 配置驱动）
- [ ] 制作 S1 Numbers 主题（4 课）
- [ ] 制作 S1 Colors 主题（3 课）
- [ ] 制作 S1 Animals 主题（3 课）
- [ ] 实现其他 3 种交互类型

### Phase 3: 激励系统（Week 6-7）
- [ ] 实现积分与星星系统
- [ ] 实现勋章解锁逻辑
- [ ] 实现贴纸收集系统
- [ ] 实现复习岛页面

### Phase 4: 优化打磨（Week 8-10）
- [ ] 音效系统集成（Howler.js）
- [ ] 语音识别集成（Web Speech API）
- [ ] 性能优化（< 3s 首屏）
- [ ] 移动端适配测试

详细计划请参考 `implementation-plan.md`。

---

## 📈 成功指标

基于 `requirements.md` 第 3.2 章：

| 指标 | 目标值 |
|------|--------|
| D1 留存率 | ≥ 60% |
| 7 日活跃率 | ≥ 35% |
| 平均学习时长 | 5-8 分钟 |
| S1 完课率 | ≥ 40% |
| 语音参与率 | ≥ 30% |
| 挫败退出率 | ≤ 15% |

---

## 🧪 测试

### 单元测试
```bash
npm run test
```

### 端到端测试
```bash
npm run test:e2e
```

### 性能测试
- 首屏加载时间 < 3s
- 单题切换 < 300ms
- 动画帧率 ≥ 30fps

---

## 📦 构建部署

### 构建生产版本
```bash
npm run build
```

### 预览构建结果
```bash
npm run preview
```

### 部署建议
- **静态托管**: Vercel / Netlify
- **CDN**: 阿里云 OSS + CDN（音频/图片）
- **PWA**: 支持离线使用

---

## 🤝 贡献指南

### 开发前必读

1. 阅读 `AI_INSTRUCTIONS.md`（15 分钟）
2. 阅读 `docs/requirements.md` 相关章节（30 分钟）
3. 体验 `prototypes/` 中的原型（15 分钟）

### 代码规范

- 遵循 `requirements.md` 第 9 章的 UX 规范
- 使用 `implementation-plan.md` 的数据结构
- 按钮尺寸 ≥ 56dp
- 动画时长 300-600ms
- 实现容错机制（2 次提示，4 次自动过）

### 提交规范

```bash
git commit -m "feat: 实现听力识别交互组件"
git commit -m "fix: 修复按钮尺寸不符合规范"
git commit -m "docs: 更新 README 文档"
```

---

## 📞 联系方式

- **项目文档**: 查看 `docs/` 目录
- **技术问题**: 参考 `AI_INSTRUCTIONS.md`
- **设计问题**: 参考 `docs/requirements.md`

---

## 📄 许可证

MIT License

---

## 🙏 致谢

感谢所有为儿童英语教育做出贡献的开发者和设计师！

---

**Happy Coding! 🚀**

让我们一起为宝宝们打造最好的英语学习体验！
