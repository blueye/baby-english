# AI Development Instructions

> **目标受众**: AI 编程助手（GitHub Copilot, Claude, GPT-4 等）  
> **用途**: 编码时的快速参考指南（详细项目信息请查看 README.md）  
> **最后更新**: 2025-12-27

---

## 📚 文档导航

- **README.md** - 项目概述、技术架构、目录结构 → 新人先读
- **docs/requirements.md** - 完整产品需求文档（PRD）→ 开发必读
- **docs/implementation-plan.md** - 开发计划、数据结构 → 技术参考
- **docs/s1-numbers-lesson1-script.md** - 完整课程示例 → 内容参考
- **prototypes/** - 可运行的交互原型 → UI/UX 参考
- **本文档** - 编码规范和最佳实践 → 编码时查阅

---

## 🎯 开发前的准备工作

### 第一次接触项目？

1. **阅读 README.md**（10 分钟）- 了解项目概述和技术架构
2. **阅读 `docs/requirements.md` 相关章节**（20 分钟）- 理解要实现的功能
3. **体验 `prototypes/` 原型**（10 分钟）- 在浏览器中查看交互效果

### 开始具体功能开发？

- **实现交互**？→ 读 `requirements.md` 第 7 章
- **实现页面**？→ 读 `requirements.md` 第 5 章  
- **实现激励**？→ 读 `requirements.md` 第 8 章
- **设计数据**？→ 读 `implementation-plan.md` 数据结构章节

---

## ✅ 编写代码时遵循的规范

#### UI/UX 规范（来自 `requirements.md` 第 9 章）

```javascript
// ✅ 正确：按钮尺寸 ≥ 56dp
<button style={{ minHeight: '56px', padding: '16px 32px' }}>
  开始学习
</button>

// ❌ 错误：按钮太小
<button style={{ height: '32px' }}>开始</button>

// ✅ 正确：动画时长 300-600ms
transition: 'all 0.3s ease'

// ❌ 错误：动画太慢
transition: 'all 2s ease'

// ✅ 正确：圆角 ≥ 12px
borderRadius: '16px'

// ❌ 错误：没有圆角
borderRadius: '4px'
```

#### 容错处理（来自 `requirements.md` 第 7 章）

```javascript
// ✅ 正确的容错逻辑
function handleIncorrectAnswer(attemptCount) {
  if (attemptCount === 1) {
    // 第 1 次错误：仅提示
    showFeedback('Oops, try again!');
  } else if (attemptCount === 2) {
    // 第 2 次错误：高亮正确答案
    highlightCorrectOption();
    showFeedback('Look at the hint!');
  } else if (attemptCount >= 4) {
    // 第 4 次错误：自动通过
    markAsCompleteWithOneStar();
  }
}

// ❌ 错误：不给提示，直接失败
function handleIncorrectAnswer() {
  showError('Wrong!');
  decrementLives();
}
```

#### 音效与反馈（来自 `requirements.md` 第 9.3 章）

```javascript
// ✅ 正确：分层音效
const AudioLayers = {
  background: new Audio('/audio/bg-music.mp3'),  // 背景音乐
  prompt: new Audio('/audio/prompt.mp3'),        // 题干语音
  feedback: new Audio('/audio/correct.mp3'),     // 反馈音效
};

// ✅ 正确：失败反馈柔和
<div className="incorrect-feedback">
  {/* 轻微抖动，不用强烈红叉 */}
  <span style={{ animation: 'shake 0.5s ease' }}>
    Try again! 😊
  </span>
</div>

// ❌ 错误：失败反馈过于强烈
<div className="error">
  ❌ WRONG! YOU FAILED! ❌
</div>
```

#### 数据结构（来自 `implementation-plan.md`）

```typescript
// ✅ 正确：使用文档中的接口
interface LessonStage {
  id: string;
  type: 'listen-tap' | 'multiple-choice' | 'drag-match' | 'voice-repeat';
  prompt?: string;
  promptAudio?: string;
  options?: StageOption[];
  feedback?: FeedbackConfig;
}

// ✅ 正确：课程配置结构
const lessonConfig = {
  id: 's1-numbers-n1',
  level: 'S1',
  theme: 'Numbers',
  stages: [/* ... */],
  reward: {
    starCriteria: { /* ... */ },
    stickers: [/* ... */]
  }
};
```

### ✅ 实现特定功能时的参考

#### 实现"听力识别"交互

1. 参考 `requirements.md` 第 7.1 章（完整流程）
2. 参考 `prototypes/app.js` 的 `selectOption` 函数
3. 参考 `s1-numbers-lesson1-script.md` 的练习 A 部分
4. 使用 `implementation-plan.md` 的 JSON Schema

#### 实现"拖拽匹配"交互

1. 参考 `requirements.md` 第 7.3 章（详细流程）
2. 使用命中区域外扩 20px 的判定逻辑
3. 实现吸附动画和回弹效果
4. 参考 `s1-numbers-lesson1-script.md` 的练习 C

#### 实现激励系统

1. 参考 `requirements.md` 第 8 章（完整规则）
2. 星星评级：
   - 3 星：错误 ≤ 2 + 完成语音
   - 2 星：错误 ≤ 5
   - 1 星：完成即可
3. 积分公式：
   ```javascript
   const points = correctCount * 10 + voiceSuccessCount * 10 + (consecutiveCorrect >= 3 ? 10 : 0);
   ```

#### 实现课程地图页面

1. 参考 `requirements.md` 第 5.1 和 5.2 章
2. 参考 `prototypes/` 中的 map 页面
3. 显示要素：
   - 主题图标
   - 完成进度（X/Y）
   - 星级（⭐☆☆）
   - 锁定状态（🔒）

---

## 📊 关键数据速查表

### S1 课程主题列表（来自 `idea.md` 第 6 章）

| 主题 | 英文 | 课程数 | 核心词汇量 | 优先级 |
|------|------|--------|-----------|--------|
| 数字 | Numbers | 4 | 10 (1-10) | P0 ⭐⭐⭐ |
| 颜色 | Colors | 3 | 6-8 | P0 ⭐⭐⭐ |
| 动物 | Animals | 3 | 9 | P1 ⭐⭐ |
| 农场 | Farm | 3 | 9 | P1 ⭐⭐ |
| 水果 | Fruits | 3 | 9 | P1 ⭐⭐ |
| 社交 | Social | 3 | 6-9 | P0 ⭐⭐⭐ |
| 家庭 | Family | 2 | 6 | P2 ⭐ |
| 身体 | Body | 2 | 5 | P2 ⭐ |
| 物品 | Things | 2 | 6 | P2 ⭐ |
| 交通 | Vehicles | 2 | 6 | P2 ⭐ |

### 4 种交互类型（来自 `idea.md` 第 7 章）

| 类型 | 英文名 | 时长 | 用途 | 难度 |
|------|--------|------|------|------|
| 听力识别 | Listen & Tap | 30s/题 | 听懂→指认 | ⭐ |
| 多选题 | Multiple Choice | 30s/题 | 语义理解 | ⭐⭐ |
| 拖拽匹配 | Drag & Match | 45s/组 | 词形连接 | ⭐⭐ |
| 语音应答 | Speak Back | 15s/词 | 开口表达 | ⭐⭐⭐ |

### 页面架构（来自 `idea.md` 第 5 章）

| 页面 | 路由 | 核心功能 | 状态 |
|------|------|----------|------|
| 首页 | `/` | 今日推荐 + 连续学习 | ✅ 原型完成 |
| 学习地图 | `/map` | S1-S3 切换 + 主题岛屿 | ✅ 原型完成 |
| 课程学习 | `/lesson/:id` | 关卡序列 + 互动 | ✅ 原型完成 |
| 奖励屋 | `/rewards` | 勋章墙 + 贴纸册 | ✅ 原型完成 |
| 复习岛 | `/review` | 错题再练 | ⏳ 待实现 |

### 性能目标（来自 `idea.md` 第 10.2 章）

| 指标 | 目标值 | 测试条件 |
|------|--------|----------|
| 首屏可交互 | < 3s | 中端设备 |
| 单题切换 | < 300ms | 资源预加载 |
| 音频播放 | 无延迟 | 本地缓存/CDN |
| 动画帧率 | ≥ 30fps | 移动端 |

---

## 🚨 常见错误与避免方式

### ❌ 错误 1：忽略容错机制

```javascript
// ❌ 错误示例
function onWrongAnswer() {
  alert('Wrong!');
  gameOver();
}

// ✅ 正确示例（来自 idea.md 第 9.4 章）
function onWrongAnswer(attemptCount) {
  if (attemptCount >= 2) {
    showHint(); // 2 次错误后给提示
  }
  if (attemptCount >= 4) {
    autoPass(); // 4 次错误自动通过
  }
}
```

### ❌ 错误 2：按钮尺寸太小

```css
/* ❌ 错误：儿童难以点击 */
.btn {
  height: 32px;
  padding: 8px 16px;
}

/* ✅ 正确：≥ 56dp（来自 idea.md 第 9.1 章） */
.btn {
  min-height: 56px;
  padding: 16px 32px;
}
```

### ❌ 错误 3：动画太慢或太快

```css
/* ❌ 错误：动画太慢，失去即时反馈 */
transition: all 2s ease;

/* ✅ 正确：300-600ms（来自 idea.md 第 9.2 章） */
transition: all 0.3s ease;
```

### ❌ 错误 4：不遵循数据结构

```javascript
// ❌ 错误：自定义结构，无法复用
const lesson = {
  name: 'Numbers 1',
  questions: [/* ... */]
};

// ✅ 正确：使用文档中的 Schema（来自 implementation-plan.md）
const lesson = {
  id: 's1-numbers-n1',
  level: 'S1',
  theme: 'Numbers',
  stages: [/* ... */],
  reward: {/* ... */}
};
```

### ❌ 错误 5：语音关卡阻塞主线

```javascript
// ❌ 错误：语音失败不能继续
if (!voiceRecognitionSuccess) {
  alert('Please say it correctly!');
  return; // 阻塞
}

// ✅ 正确：语音可跳过（来自 idea.md 第 7.4 章）
<VoiceStage skippable={true} onSkip={nextStage} />
```

---

---

## 🔍 快速定位文档内容

当你需要查找特定信息时，使用这些关键词：

| 需求 | 搜索关键词 | 文档 | 章节 |
|------|-----------|------|------|
| 按钮尺寸 | "56dp", "最小尺寸" | requirements.md | 第 9.1 章 |
| 动画时长 | "300-600ms" | requirements.md | 第 9.2 章 |
| 容错处理 | "连续失败", "2 次错误" | requirements.md | 第 9.4 章 |
| 课程配置 | "JSON Schema" | implementation-plan.md | 数据结构章节 |
| 听力识别 | "Listen & Tap" | requirements.md | 第 7.1 章 |
| 积分规则 | "积分计算" | requirements.md | 第 8.1 章 |
| 星星评级 | "星级判定" | s1-numbers-lesson1-script.md | 阶段 7 |
| 资源命名 | "资源命名规范" | implementation-plan.md | 资源规范章节 |

---

## ✨ 核心开发原则（请牢记）

1. **儿童友好至上**
   - 大按钮（≥56dp）、大字号、高对比度
   - 即时反馈、清晰动画
   - 容错宽松、不制造挫败

2. **遵循文档设计**
   - 不要自创交互流程
   - 使用文档中的数据结构
   - 参考原型的实现方式

3. **保持简单**
   - 每屏只做一件事
   - 避免复杂操作
   - 能用图标不用文字

4. **性能优先**
   - 首屏 < 3s
   - 动画流畅 ≥ 30fps
   - 资源预加载

5. **可配置化**
   - 课程内容用 JSON 配置
   - 不要硬编码题目

---

**祝编码愉快！🚀**

遇到疑问时，先查阅 README.md 和相关设计文档。

---

**文档版本**: v1.1  
**创建日期**: 2025-12-27  
**维护者**: Product Team

