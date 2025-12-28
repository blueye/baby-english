# 选项随机排序功能

## 概述

所有交互组件（ListenTap、MultipleChoice、AnimalIdentification、DragMatch）现在都会在每次加载阶段时随机打乱选项顺序，防止儿童记住固定位置而不是真正学习内容。

## 实现方式

### 共享工具函数
创建了 `/src/utils/array.ts`，包含：
- `shuffleArray<T>(array: T[]): T[]` - 使用 Fisher-Yates 算法打乱数组
- `pickRandomItems<T>(array: T[], count: number): T[]` - 随机选择N个元素

### 使用方法

```typescript
import { shuffleArray } from '@/utils/array'

// 在组件中
const [shuffledOptions, setShuffledOptions] = useState<typeof stage.options>([])

useEffect(() => {
  // 每次阶段变化时重新打乱
  setShuffledOptions(shuffleArray(stage.options || []))
}, [stage.id])

// 渲染时使用打乱后的选项
{shuffledOptions.map(option => (...))}
```

## 影响的组件

1. **ListenTap** (`/src/components/interactions/ListenTap.tsx`)
   - ✅ 选项每次随机排序
   - 防止儿童记住"第一个是正确答案"

2. **MultipleChoice** (`/src/components/interactions/MultipleChoice.tsx`)
   - ✅ 选项每次随机排序
   - 增加复习的有效性

3. **AnimalIdentification** (`/src/components/interactions/AnimalIdentification.tsx`)
   - ✅ 音频选项每次随机排序
   - 确保儿童真正理解句子内容

4. **DragMatch** (`/src/components/interactions/DragMatch.tsx`)
   - ✅ 拖拽项每次随机排序
   - 提高匹配练习的难度

## 教育价值

### 防止位置记忆
- ❌ 错误：儿童记住"第二个按钮总是对的"
- ✅ 正确：儿童必须真正识别内容才能选择

### 提高复习效果
- 同一课程重复学习时，每次选项顺序都不同
- 强化真正的知识掌握，而非机械记忆

### 增加挑战性
- 随机顺序让课程更具挑战性
- 保持学习的新鲜感和参与度

## 技术细节

### Fisher-Yates 算法
```typescript
function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}
```

### 特点
- **O(n) 时间复杂度** - 高效
- **均匀分布** - 每种排列出现概率相同
- **不变性** - 不修改原数组，返回新数组
- **类型安全** - 完整的 TypeScript 泛型支持

## 测试

提供了完整的单元测试 (`/src/utils/array.test.ts`)：
- ✅ 验证数组长度不变
- ✅ 验证所有元素都保留
- ✅ 验证原数组不被修改
- ✅ 验证产生不同排列
- ✅ 边界情况处理（空数组、单元素）

## 性能影响

- **最小化性能开销**：仅在阶段切换时打乱一次
- **内存友好**：使用浅拷贝，不增加显著内存开销
- **用户体验**：打乱操作瞬间完成，不影响流畅度

## 未来扩展

可以考虑添加更多工具函数：
- `weightedShuffle` - 基于权重的随机排序
- `stratifiedSample` - 分层抽样
- `rotateArray` - 循环轮换（适合复习场景）

---

**更新日期**: 2025-12-28  
**影响版本**: v1.0.0+
