# 幼儿园宝宝分级互动英语学习网站 - 实施计划

> 基于需求文档 `requirements.md` 的开发实施路线图
> 
> 创建日期：2025-12-27

---

## 📋 项目概览

### 项目目标
为 3-6 岁幼儿打造一个分级互动式英语学习网站（儿童端），通过游戏化、可视化的方式建立英语语感与基础口语表达。

### 技术栈建议
- **前端框架**: React 18+ / Vue 3+
- **状态管理**: Redux Toolkit / Pinia
- **UI 框架**: Tailwind CSS + Framer Motion（动画）
- **音频处理**: Howler.js
- **语音识别**: Web Speech API / 第三方 ASR SDK
- **构建工具**: Vite
- **部署**: Vercel / Netlify / 阿里云 OSS + CDN

---

## 🎯 里程碑规划（4个阶段）

### Phase 1: 基础架构 + 核心交互原型（Week 1-2）
**目标**: 搭建项目基础，实现一个可交互的 Demo

#### 1.1 项目初始化
- [ ] 创建项目脚手架（React/Vue + TypeScript）
- [ ] 配置开发环境（ESLint, Prettier, Husky）
- [ ] 搭建路由结构（首页/地图/课程/奖励屋/复习岛）
- [ ] 配置状态管理（用户进度、积分、勋章）
- [ ] 设计数据结构 Schema（见附录 A）

#### 1.2 UI 组件库（儿童友好）
- [ ] Button 组件（大尺寸 ≥56dp，圆角，触摸反馈）
- [ ] Card 组件（课程卡片、关卡卡片）
- [ ] ProgressBar 组件（学习进度）
- [ ] Modal 组件（奖励弹窗、提示框）
- [ ] Avatar 组件（角色形象）

#### 1.3 核心交互原型（选一个完整实现）
- [ ] **听力识别**：实现"听音找图"完整流程
  - 音频播放 + 重播按钮
  - 3-4 张图片选项布局
  - 正确/错误反馈动画
  - 容错机制（2 次错误后提示）

**交付物**: 
- 可运行的 Demo
- 组件文档（Storybook）
- 技术方案文档

---

### Phase 2: S1 课程内容开发（Week 3-5）

#### 2.1 课程配置系统
- [ ] 设计课程配置 JSON Schema
- [ ] 开发课程加载器（解析配置、预加载资源）
- [ ] 实现课程地图页面
  - 主题岛屿布局（10 个主题）
  - 关卡锁定/解锁逻辑
  - 星级显示（1-3 星）

#### 2.2 S1 内容制作（10 个主题）
**优先级排序**:
1. **Numbers**（4课）- 最容易制作和测试
2. **Colors**（3课）
3. **Animals**（3课）
4. **Social**（3课）- 高频使用
5. **Fruits**（3课）
6. **Farm**（3课）
7. **Body**（2课）
8. **Family**（2课）
9. **Things**（2课）
10. **Vehicles**（2课）

**每个主题需要**:
- [ ] 课程配置文件（JSON）
- [ ] 题目脚本（关卡设计）
- [ ] 图片素材（SVG/PNG，统一尺寸）
- [ ] 音频素材（TTS 或真人录音，格式 MP3/AAC）
- [ ] 动画资源（Lottie JSON 或 CSS 动画）

#### 2.3 四类交互完整实现
- [ ] **听力识别**（Listen & Tap）
- [ ] **多选题**（Listen/Read & Choose）
- [ ] **拖拽匹配**（Drag & Match）
- [ ] **语音应答**（Speak Back）

**交付物**:
- S1 全部课程可运行
- 内容制作工具/模板
- 素材规范文档

---

### Phase 3: 激励系统 + 复习功能（Week 6-7）

#### 3.1 积分与星星系统
- [ ] 实时积分计算（正确 +10，连击 +10）
- [ ] 星星评级算法（1-3 星）
- [ ] 积分动画（数字跳动 + 粒子效果）
- [ ] 本地数据持久化（LocalStorage/IndexedDB）

#### 3.2 勋章系统
- [ ] 勋章解锁逻辑（主题完成、连续学习、语音参与）
- [ ] 勋章墙页面
- [ ] 新勋章解锁动画

#### 3.3 收集物系统
- [ ] 贴纸掉落逻辑（随机 + 概率）
- [ ] 贴纸册页面
- [ ] 重复贴纸转积分

#### 3.4 复习系统
- [ ] 错题记录（标记错误的题目 ID）
- [ ] 复习岛页面（展示薄弱项）
- [ ] 间隔复习提示（轻量算法）

**交付物**:
- 完整激励系统
- 数据统计面板（开发用）

---

### Phase 4: 优化与打磨（Week 8-10）

#### 4.1 UX 优化
- [ ] 音效系统（分层：背景音乐、音效、语音）
- [ ] 动效打磨（Framer Motion，300-600ms）
- [ ] 加载优化（骨架屏、资源预加载）
- [ ] 触摸反馈优化（防误触、手势识别）

#### 4.2 性能优化
- [ ] 首屏加载时间 < 3s
- [ ] 图片懒加载 + WebP 格式
- [ ] 音频预加载与缓存
- [ ] 代码分割（按路由 + 按主题）

#### 4.3 兼容性与测试
- [ ] 移动端适配（iOS Safari / Android Chrome）
- [ ] 平板横屏/竖屏适配
- [ ] 语音权限引导优化
- [ ] 离线支持（PWA）

#### 4.4 埋点与数据
- [ ] 学习行为埋点（开始、完成、退出、错误）
- [ ] 漏斗分析（首次加载 -> 完成首课 -> 7 日留存）
- [ ] 错误率统计（按题型、按主题）

**交付物**:
- 生产环境部署
- 测试报告
- 运营数据看板

---

## 📊 数据结构设计（Appendix A）

### A.1 课程配置 Schema

```json
{
  "id": "s1-numbers-n1",
  "level": "S1",
  "theme": "Numbers",
  "lessonNumber": 1,
  "title": "Numbers 1-3",
  "description": "学习数字 one, two, three",
  "estimatedTime": 300,
  "targetWords": ["one", "two", "three"],
  "targetPhrases": [
    "What's this number?",
    "It's number three."
  ],
  "stages": [
    {
      "id": "warmup",
      "type": "intro",
      "audio": "/audio/s1/numbers/n1-intro.mp3",
      "animation": "/animations/number-intro.json"
    },
    {
      "id": "stage1",
      "type": "listen-tap",
      "prompt": "Show me number two",
      "promptAudio": "/audio/s1/numbers/n1-stage1-q1.mp3",
      "options": [
        {
          "id": "opt1",
          "image": "/images/numbers/one.svg",
          "value": "one",
          "correct": false
        },
        {
          "id": "opt2",
          "image": "/images/numbers/two.svg",
          "value": "two",
          "correct": true
        },
        {
          "id": "opt3",
          "image": "/images/numbers/three.svg",
          "value": "three",
          "correct": false
        }
      ],
      "feedback": {
        "correct": {
          "audio": "/audio/feedback/correct.mp3",
          "animation": "sparkle",
          "message": "Right! It's number two."
        },
        "incorrect": {
          "audio": "/audio/feedback/try-again.mp3",
          "message": "Try again!"
        }
      },
      "hints": {
        "after": 2,
        "type": "highlight"
      }
    }
  ],
  "reward": {
    "stars": 3,
    "coins": 30,
    "stickers": ["sticker-numbers-1", "sticker-numbers-2"]
  }
}
```

### A.2 用户进度数据结构

```typescript
interface UserProgress {
  userId: string;
  currentLevel: 'S1' | 'S2' | 'S3';
  totalCoins: number;
  continuousDays: number;
  lastActiveDate: string;
  
  lessonsCompleted: {
    lessonId: string;
    stars: 1 | 2 | 3;
    completedAt: string;
    attempts: number;
  }[];
  
  badges: {
    badgeId: string;
    unlockedAt: string;
  }[];
  
  stickers: {
    stickerId: string;
    count: number;
  }[];
  
  reviewQueue: {
    lessonId: string;
    stageId: string;
    errorCount: number;
    lastReviewAt: string;
  }[];
}
```

---

## 🎨 视觉与资源规范

### 资源命名规范
```
/assets/
  /images/
    /numbers/
      one.svg
      two.svg
      ...
    /colors/
      red.svg
      blue.svg
      ...
  /audio/
    /s1/
      /numbers/
        n1-intro.mp3
        n1-stage1-q1.mp3
        ...
    /feedback/
      correct.mp3
      try-again.mp3
      good-job.mp3
  /animations/
    /lottie/
      sparkle.json
      star-collect.json
      ...
```

### 设计规范
- **色彩**: 主色调明亮温暖（黄/橙/绿），避免强烈红色
- **字体**: 圆润无衬线字体，最小字号 18px
- **按钮**: 最小触摸区域 56dp，圆角 12-16px
- **动画时长**: 300-600ms（快速反馈），避免超过 1s
- **音效**: 音量控制在 -12dB 至 -6dB，避免突然大声

---

## 📈 成功指标与监控

### 核心指标
- **D1 留存率**: ≥ 60%
- **7 日活跃率**: ≥ 35%
- **平均单次学习时长**: 5-8 分钟
- **S1 完课率**: ≥ 40%
- **语音参与率**: ≥ 30%
- **挫败退出率**: ≤ 15%

### 监控埋点
```typescript
// 关键事件
enum TrackingEvent {
  APP_LAUNCH = 'app_launch',
  LESSON_START = 'lesson_start',
  LESSON_COMPLETE = 'lesson_complete',
  STAGE_CORRECT = 'stage_correct',
  STAGE_INCORRECT = 'stage_incorrect',
  VOICE_ATTEMPT = 'voice_attempt',
  VOICE_SUCCESS = 'voice_success',
  BADGE_UNLOCK = 'badge_unlock',
  APP_EXIT = 'app_exit',
}
```

---

## 🚀 下一步行动

### 立即开始（优先级 P0）
1. [ ] 确定技术栈并初始化项目
2. [ ] 设计并评审 UI 组件库原型
3. [ ] 完成 1 个完整课程的 Demo（Numbers Lesson 1）
4. [ ] 准备素材制作流程（图片/音频外包或 AI 生成）

### 短期规划（Week 1-2）
1. [ ] 搭建开发环境与 CI/CD
2. [ ] 完成"听力识别"交互的可用原型
3. [ ] 设计课程配置系统并编写工具脚本

### 资源需求
- **前端开发**: 1-2 人
- **UI 设计**: 1 人（可兼职）
- **音频制作**: 外包或使用 TTS
- **插画设计**: 外包或购买素材包

---

## 📎 附录

### 推荐工具与资源
- **原型设计**: Figma
- **动画制作**: Lottie (LottieFiles)
- **音效素材**: Freesound, Epidemic Sound
- **TTS 服务**: Google Cloud TTS, Azure TTS
- **插画素材**: Freepik, unDraw, Storyset
- **字体**: Google Fonts (Fredoka, Nunito)

### 参考案例
- Duolingo ABC（儿童英语启蒙）
- Khan Academy Kids（游戏化学习）
- Endless Alphabet（词汇学习交互）

---

**文档版本**: v1.0  
**最后更新**: 2025-12-27  
**维护者**: Product Team
