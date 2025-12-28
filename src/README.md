# Baby English - 开发指南

## 项目概述

Baby English 是一个为 3-6 岁幼儿打造的分级英语学习网站。采用 React 18 + TypeScript + Vite 技术栈，提供游戏化、可视化的互动学习体验。

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 3. 构建生产版本

```bash
npm run build
```

## 项目结构

```
src/
├── components/           # React组件
│   ├── ui/              # 基础UI组件
│   │   ├── Button.tsx   # 按钮组件 (≥56dp触摸目标)
│   │   ├── Card.tsx     # 卡片组件
│   │   ├── Modal.tsx    # 模态框组件
│   │   └── ProgressBar.tsx # 进度条组件
│   ├── interactions/    # 交互类型组件
│   │   ├── ListenTap.tsx    # 听力识别 ✅
│   │   ├── MultipleChoice.tsx # 多选题 🚧
│   │   ├── DragMatch.tsx     # 拖拽匹配 🚧
│   │   └── VoiceRepeat.tsx   # 语音应答 🚧
│   └── AudioPlayer.tsx  # 音频播放器
│
├── pages/               # 页面组件
│   ├── HomePage.tsx           # 首页
│   ├── LearningMapPage.tsx    # 学习地图
│   ├── LessonPage.tsx         # 课程页
│   ├── RewardPage.tsx         # 奖励屋
│   └── ReviewPage.tsx         # 复习岛
│
├── stores/              # Zustand状态管理
│   ├── userStore.ts     # 用户状态 (持久化)
│   └── gameStore.ts     # 游戏状态 (临时)
│
├── data/                # 静态数据
│   └── lessons.ts       # 课程配置数据
│
├── types/               # TypeScript类型定义
│   └── index.ts         # 核心类型
│
├── routes/              # 路由配置
│   └── index.tsx
│
├── App.tsx             # 根组件
├── main.tsx            # 应用入口
└── index.css           # 全局样式
```

## 核心功能模块

### 1. 状态管理 (Zustand)

#### userStore (用户状态)
- 持久化到 localStorage
- 管理: 用户信息、积分、星星、勋章、课程进度

```typescript
const { profile, updateProgress, addCoins } = useUserStore()
```

#### gameStore (游戏状态)
- 会话临时状态
- 管理: 当前课程、关卡进度、错误次数

```typescript
const { gameState, startLesson, nextStage } = useGameStore()
```

### 2. 交互组件类型

#### Listen-Tap (听力识别) ✅
- 播放音频提示
- 显示3-4个图片选项
- 验证选择，提供反馈
- 容错: 2次错误后提示，4次错误自动通过

#### Multiple-Choice (多选题) 🚧
- 类似 Listen-Tap，但选项可以是文字+图片
- S1阶段优先图片

#### Drag-Match (拖拽匹配) 🚧
- 拖拽单词卡片到匹配图片
- 命中检测: 目标区域 + 12-20px扩展
- 反馈: 正确吸附动画，错误弹回

#### Voice-Repeat (语音应答) 🚧
- 可选/可跳过
- 使用 Web Speech API
- 关键词匹配，不要求完美

### 3. 儿童友好设计规范

**必须遵守的UX原则:**

1. **触摸目标**: 所有按钮 ≥56dp (56px)
2. **圆角设计**: 交互元素 ≥12px
3. **动画时长**: 300-600ms，避免超过1秒
4. **错误容忍**:
   - 1次错误: "再试一次" (温和提示)
   - 2次错误: 高亮正确选项
   - 4次错误: 自动通过 (给1星)
5. **反馈方式**: 使用温和动画(shake)，避免红X图标

### 4. 课程数据结构

```typescript
interface LessonConfig {
  id: string              // 例: "s1-numbers-1"
  level: 'S1' | 'S2' | 'S3'
  theme: ThemeType        // "Numbers", "Colors" 等
  title: string
  targetWords: string[]   // 目标单词
  stages: LessonStage[]   // 关卡数组
  reward: {
    stars: number         // 最高星数
    coins: number
    stickers?: string[]
  }
}
```

完整类型定义见 `src/types/index.ts`

### 5. 星星评分算法

```typescript
function calculateStars(errors: number, voiceCompleted: boolean) {
  if (errors <= 2 && voiceCompleted) return 3
  if (errors <= 5) return 2
  return 1  // 完成即给1星
}
```

### 6. 金币计算

```typescript
coins = correctCount * 10 + voiceSuccessCount * 10
```

## 开发流程

### 添加新课程

1. 在 `src/data/lessons.ts` 创建课程配置
2. 准备音频文件到 `public/audio/`
3. 准备图片资源到 `public/images/`
4. 测试课程流程

### 添加新交互类型

1. 在 `src/components/interactions/` 创建组件
2. 实现 `onComplete(correct, attempts)` 回调
3. 遵循容错机制和反馈规范
4. 在 `LessonPage.tsx` 中注册组件

### 状态更新

```typescript
// 记录课程完成
const { updateProgress } = useUserStore()
updateProgress({
  lessonId: 's1-numbers-1',
  completed: true,
  stars: 3,
  coins: 30,
  attempts: 5,
  errors: 1,
  voiceCompleted: true,
  completedAt: new Date()
})
```

## 常用命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 代码检查
npm run lint
```

## 技术栈

- **框架**: React 18
- **语言**: TypeScript 5
- **构建**: Vite 5
- **状态**: Zustand 4
- **路由**: React Router 6
- **样式**: Tailwind CSS 3
- **动画**: Framer Motion 10
- **音频**: Howler.js 2

## 资源命名规范

### 音频文件
```
/audio/
  /s1/numbers/
    n1-intro.mp3          # 课程介绍
    n1-stage1-q1.mp3      # 关卡1问题1
  /feedback/
    correct.mp3           # 通用正确反馈
    try-again.mp3         # 通用重试提示
```

### 图片文件
```
/images/
  /numbers/
    one.svg
    two.svg
  /colors/
    red.svg
    blue.svg
```

## 性能优化建议

1. **懒加载路由**: 使用 `React.lazy()` 和 `Suspense`
2. **图片优化**: 使用 SVG 或 WebP 格式
3. **音频预加载**: 在课程开始前预加载音频
4. **代码分割**: 按主题分割课程数据包

## 调试技巧

### 查看用户状态
```javascript
// 浏览器控制台
localStorage.getItem('baby-english-user')
```

### 重置用户进度
```javascript
// 浏览器控制台
localStorage.removeItem('baby-english-user')
// 刷新页面
```

### 跳过课程关卡
在 `LessonPage.tsx` 中临时修改 `nextStage()` 逻辑

## 待实现功能

查看 `IMPLEMENTATION_STATUS.md` 获取完整的功能清单和优先级。

**高优先级 (P0):**
- Multiple-Choice 交互组件
- Drag-Match 交互组件
- S1-Numbers 完整4课数据
- S1-Colors 3课数据

## 参考文档

- [产品需求文档](docs/requirements.md) - UX规范和交互流程
- [实施计划](docs/implementation-plan.md) - 技术架构和数据Schema
- [示例课程脚本](docs/s1-numbers-lesson1-script.md) - 完整课程实现示例
- [实施进度](IMPLEMENTATION_STATUS.md) - 当前开发进度

## 贡献指南

1. 遵循儿童友好设计原则
2. 保持代码类型完整性
3. 添加必要的注释
4. 测试交互流程
5. 更新 IMPLEMENTATION_STATUS.md

---

**当前版本**: v0.1.0  
**最后更新**: 2025-12-27
