# Baby English - 实施进度

> **最后更新**: 2026-08-07

## ✅ 已完成的功能

### 阶段一：基础架构 (已完成 100%)
- [x] 项目初始化 - React + TypeScript + Vite
- [x] 配置 Tailwind CSS 和基础样式系统
- [x] 建立类型定义和数据模型 (types/)
- [x] 配置 Zustand 状态管理 (用户状态、游戏状态)
- [x] 配置 React Router 路由
- [x] 集成 Framer Motion 动画库

### 阶段二：基础UI组件 (已完成 100%)
- [x] Button 组件 - 符合儿童友好设计 (≥56dp)
- [x] Card 组件 - 支持多种变体和状态
- [x] ProgressBar 组件 - 进度可视化
- [x] Modal 组件 - 对话框和弹窗
- [x] 错误边界组件 (ErrorBoundary)

### 阶段三：核心功能组件 (已完成 100%)
- [x] 音频播放器 (AudioPlayer) - 基于 Howler.js
- [x] Listen-Tap 交互组件 - 完整实现，选项随机化
- [x] Multiple-Choice 交互组件 - 完整实现，选项随机化
- [x] Drag-Match 交互组件 - 完整实现，智能碰撞检测
- [x] Voice-Repeat 交互组件 - 完整实现（可选）
- [x] Animal-Identification 交互组件 - 新增，句子级别识别

### 阶段四：页面实现 (已完成 100%)
- [x] 首页 (HomePage) - 用户信息展示和导航
- [x] 学习地图页 (LearningMapPage) - S1主题展示，支持多主题
- [x] 自然拼读地图页 (PhonicsMapPage, `/phonics`) - 按阶段列出 14 个拼读单元，未实现的显示即将推出，首页单独入口；上方是给家长的学习记录（字母音、合音、拆音、拼词四项的独立正确率、提示次数、隔天保持和复习建议）
- [x] 小熊生活岛 (`/play`) - 首页独立入口，17 个主题：水果 3 课、颜色 3 课、天气 3 课、心情 4 课、家庭相册 3 课、厨房 4 课、玩具整理 4 课、动物伙伴 4 课、身体 4 课、穿衣 3 课、位置捉迷藏 4 课、公园 3 课、交通 3 课、生日 3 课、形状 4 课、生活日程 4 课、朋友 5 课；地图展示三个难度阶段并可筛选，穿插故事、听做、图画搭建、位置搬家、节奏、表达和亲子活动，包含独立记录的动手理解及家长观察
- [x] 绘本 (`/books`) - 首页独立入口，书架按系列列出绘本，先有 Peep Inside 系列的 Night Time（封面加 7 个跨页、18 个折页）。阅读页一屏一个跨页，进页自动朗读并逐词高亮，点句子重读；折页没翻时抖动提示，点开后读出盖片下的话，hoot、croak、tweet、rustle 用真实录音；记下读到第几页，没读完的下次接着读。顶栏可以关掉自动读（进页、翻折页都不出声，点哪句读哪句），朗读速度在 1、0.9、0.75 倍之间切换（播放时变速，不用重新生成读音），两项设置记在本机。文字按原书录入，照片里看不到的 5 句按书意补写，在 `src/data/books/night-time.json` 里标了 `added`；画在 `src/components/book/nightTimeArt.tsx`，读音和逐词时间由 `python3 tools/generate_book_audio.py night-time` 生成
- [x] Peep Inside 系列《Night Time 2》 (`/books/night-time-2`) - 根据同一组 17 张原书照片重绘封面和 7 个跨页，有独立的书架入口和阅读进度。18 处折页配有 60 段逐词高亮的英文朗读，正文沿用已校对的录音及音效，照片未拍全的 5 句在 `src/data/books/night-time-2.json` 中标记为 `added`
- [x] Peep Inside 系列《The Zoo》 (`/books/inside-the-zoo`) - 根据 11 张照片制作封面、7 个跨页和 13 个折页，提供 42 段英文朗读、逐词高亮和动物及环境录音。照片未拍清的 4 句在 `src/data/books/inside-the-zoo.json` 中标记为 `added`。插画在 `src/components/book/insideTheZooArt.tsx`，录音出处在 `tools/animal-sounds/README.md`
- [x] Honey English Picture Books 系列《Where Is My Candy?》 (`/books/where-is-my-candy`) - 根据 7 张照片重绘封面和 6 个跨页，实现小狗耳朵、鳄鱼嘴巴、鸭子翅膀和宝宝围兜 4 处折页，配有 14 段英文朗读和逐词高亮。照片未拍到的 4 句折页文字在 `src/data/books/where-is-my-candy.json` 中标记为 `added`
- [x] Honey English Picture Books 系列《Pull up a Blanket》 (`/books/pull-up-a-blanket`) - 根据 6 张照片重绘封面和 5 个跨页（猎豹、小猪、大象、小狗、宝宝），配有 20 段英文朗读和逐词高亮。原书那块用丝带连着的布被子做成阅读器里新的“拉盖”盖片（`PullPanel`）：右页底部露出一截粉色爱心被子，点一下拉上来盖到下巴，再点拉回去。最后一页被布被子挡住的一句在 `src/data/books/pull-up-a-blanket.json` 中补写并标记为 `added`
- [x] 数数书《I Count the Toys》 (`/books/i-count-the-toys`) - 根据 12 张照片重绘 1 到 20 的十个跨页和两个 YOU TRY IT 跨页，加一张封面。阅读器新增通用的“点着数”互动（书数据里的 `counts`、画里的 `counters`）：点一样玩具跳一下、标上数字并读出数到几，一组数完读这一页的句子；YOU TRY IT 页数完一组读出这组有几个，数对的那组被圈出来。没拍到封面，书名和 4 句 YOU TRY IT 反馈在 `src/data/books/i-count-the-toys.json` 中标记为 `added`
- [x] Ah! Physics 系列《Party Time》 (`/books/party-time`) - 根据 7 张照片重绘封面和 6 个跨页，保留原书正文和 4 则科学小知识，配有 23 段逐词高亮的英文朗读。点刀把蛋糕切成片，两页的杯子都可以分别加果汁，还可给气球充气和放飞气球。
- [x] Look Inside!《Run, mouse, run!》 (`/books/run-mouse-run`) - 根据 8 张照片重绘封面和 7 个跨页，配有 11 段逐词高亮的英文朗读。每个跨页都能点按演示小鼠的路线，包括翻椅子、跑过桌面、爬杯子、下桌腿、进出盒子、穿鞋钻洞，以及从洞口探头。
- [x] Little Scholastic《Uh-oh! I’m Sorry》 (`/books/uh-oh-im-sorry`) - 根据 10 张照片重绘 5 个跨页的正反状态，并绘制数字封面。每页有一块从右向左翻开的大折页，打开后露出道歉和回应，配有 21 段逐词高亮的英文朗读。
- [x] 课程列表页 (ThemePage) - 点主题后自选课程，标出下一课和已得星星
- [x] 课程页面 (LessonPage) - 支持16种交互类型，完成后可直接进入同主题下一课；星级按每关错误次数计算（`src/utils/scoring.ts`），重玩保留最好成绩
- [x] 奖励屋页面 (RewardPage) - 显示勋章和贴纸
- [x] 复习岛页面 (ReviewPage) - 占位页面

### 阶段五：数据和状态 (已完成 100%)
- [x] LocalStorage 持久化 (通过 Zustand persist)
- [x] S1-Numbers 7课数据 (1-10 认读和数数：看故事 / 认一认 / 听一听 / 数一数 / 有几个 / 数字和数量翻牌配对 / 数字火车)
- [x] S1-Colors 7课数据 (10 种颜色，句型 What color is it? / It's red.；看故事 / 认一认 / 听一听 / 说一说 / 涂一涂 / 找一找 / 颜料和同色东西翻牌配对)
- [x] S1-Animals 7课数据 (10 种动物: elephant, monkey, giraffe, zebra, panda, hippo, leopard, turtle, hamster, goldfish；句型 I see an elephant. / It's a monkey.；看故事 / 认一认 / 听一听 / 说一说 / 猜影子 / 动物和影子翻牌配对 / 动物园全景)
- [x] S1-Farm 7课数据 (cow, pig, sheep, horse, chicken, duck, goat, dog 和叫声，叫声是真实录音，来源见 `tools/animal-sounds/README.md`；句型 The cow says moo.；看故事 / 认一认 / 听一听 / 谁在叫 / 怎么叫 / 翻一翻 / 农场里找动物)
- [x] S1-Fruits 7课数据 (第 1 课儿歌 Are You Hungry?；其余 6 课 12 种水果: 认一认 / 听一听 / 说一说 I like apples. / 找一找 / 翻一翻 / 水果店)
- [x] S1-Social 7课数据 (good morning, hello, please, thank you, you're welcome, sorry, that's OK, goodbye, good night；看故事 / 认一认 / 听一听 / 怎么说 / 接一接 / 翻一翻 / 演一演)
- [x] S1-Body 7课数据 (12 个部位；儿歌 Head, Shoulders, Knees and Toes / 认一认 / 在全身图上点部位 / 说一说 This is my nose. / 数一数 / 翻一翻 / 跟着摸)
- [x] S1-Family 12课数据 (课本 My Family 单元 Unit 4: 目标词 dad, family，句型 This is my dad. / I love my family.；扩充到 dad, mom, brother, sister, baby, grandpa, grandma, uncle, aunt；看故事 / 认一认 / 听一听 / 猜一猜 / 翻一翻 / 全家福。课堂儿歌 The People in My Family: mommy, daddy, sister, brother, uncle, aunt, grandma, grandpa, cousin，句型 This is my mommy. / Say hello to the people in my family.；唱一唱 / 认一认 / 听一听 / 说一说 / 翻一翻 / 家庭活动：点全家福说 This is my ...、聊家人喜欢做什么)
- [x] S1-Things 7课数据 (basketball, football, book, toy, chair, table, bag, pencil, cup, hat；句型 This is my book. / It's a book.；看故事 / 认一认 / 听一听 / 说一说 / 房间里找东西 / 翻一翻 / 说说我的东西)
- [x] S1-Letters 8课数据 (字母歌 + A-Z 分组 5 课 + 找一找 + 综合复习；分组课以单词卡开场、大小写翻牌配对收尾)
- [x] S1-Pet 6课数据 (课堂儿歌 I Have a Pet: dog, cat, bird, fish, lion, mouse, pet；句型 I have a pet. / It is a ...；唱一唱 / 认一认 / 听一听 / 说一说 / 翻一翻 / 我的宠物)
- [x] S1-Habit 4课数据 (课本 Go to the Toilet 单元: playing, poo, toilet, drawing, slippers, driving, mirror, reading, potty, smiling；看故事 / 认一认 / 听一听 / 翻一翻)
- [x] S1-Seasons 12课数据 (课本 It's Fun 单元: spring, flowers, summer, stream, fish, fall, leaves, winter, snow, crying；Unit 3 句型 It is fall. / I can see red leaves. / Leaves are falling.；Unit 4 句型 It's winter. It's snowing. / I like colorful snow. / Oh, my! I am crying.；看故事 / 认一认 / 听一听 / 说一说 / 翻一翻；儿歌 The Seasons Song: spring, summer, fall, winter, flowers, sun, leaves, snow，句型 Winter and spring, summer and fall. / In the summer I love the sun.，每季配一句特点：花开、天热、树叶变黄落下、下雪；唱一唱 / 认一认 / 听一听 / 说一说 / 翻一翻 / 家庭活动；Unit 3 家庭活动：重看故事，练 fall, leaves 和三句句型)
- [x] S1-Bingo 6课数据 (课堂儿歌 Bingo，唱到被换掉的字母改做动作: clap, jump, pat your head, pat your legs, pat your tummy；句型 Clap your hands. / Jump up and down. / Pat your head. / Pat your legs. / Pat your tummy.；唱一唱 / 认一认 / 听一听 / 说一说 / 翻一翻 / 跟着做)
- [x] S1-Marriage 5课数据 (课本 Marry Me 单元 Unit 1-4 复习: love, marry, teddy bear, shout, voice, throw, talk, milk, ring, veil；看故事 / 认一认 / 听一听 / 说一说 / 翻一翻)
- [x] S1-House 7课数据 (课堂儿歌 Can You Find a Cat?: cat, dog, bird, fish, bathroom, kitchen, bedroom；句型 Can you find a cat? / Where is the bird? / The fish is in the kitchen.；唱一唱 / 认一认 / 听一听 / 房子里找动物 / 说一说 / 翻一翻 / 捉迷藏)
- [x] S1-Market 13课数据 (课本 Go to the Market 单元。Unit 1: bag, list, market；句型 This is a bag / a market / a list. / I can see a big bag. / Let's go to the market.；看故事 / 认一认 / 听一听 / 说一说 / 翻一翻 / 跟着说。Unit 4: car, puzzle；句型 Here you are! / I love this puzzle! / I want a red car!；玩具摊故事 / 认一认 / 听一听 / 给小汽车涂色 / 说一说 / 翻一翻 / 家庭活动：重看整个故事、读学过的词、挑三样东西写购物清单)
- [x] S1-AnimalBand 7课数据 (The animal band：elephant、octopus，句型 I can see an elephant. / The elephant is gray.；配套原创短故事 / 认一认 / 听一听 / 一起读 / 涂灰色 / 翻牌配对 / 家庭重读与新词练习)
- [x] S1-Hear 7课数据 (课堂儿歌 What Do You Hear?: dog, cat, duck, rooster, pig, elephant 和叫声；句型 Listen, listen. What do you hear? / I hear a dog.；唱一唱 / 认一认 / 听一听 / 谁在叫 / 说一说 / 动物和叫声翻牌配对 / 猜叫声)
- [x] S1-Water Unit 1 共 7 课 (课本 Playing in the Water 单元：pool, swim；句型 It is a pool. / I can swim. / Fish can swim.；看故事 / 认一认 / 听一听 / 说一说 / 谁会游泳 Can a duck swim? / 翻一翻 / 家庭活动：重看故事、跟着说重点句、Can a lion swim? 问答)
- [x] S1-Water Unit 3 共 5 课。雨天故事、dirty 和 umbrella 点读、天气与雨伞颜色及小狗沾泥的听辨和问答、家庭复读和跟读。
- [x] 取消顺序解锁：学习地图的主题和拼读地图的单元都能直接进，主题里的课本来就不锁
- [x] S1-PlayColors 8课数据 (课本 Let's Play With Colors 单元 Unit 1-2: red, yellow, white, blue, tail, wings, back；句型 The dinosaur has a tail. / My back is white. / The wings are yellow.；给恐龙涂色的故事 / 认一认 / 听一听（在恐龙身上点部位）/ 说一说 / 哪只恐龙 / 涂一涂 / 翻一翻 / 家庭活动：重看故事、跟着说重点句、复习单词)
- [x] S1-Picnic 6课数据 (课本 Picnic 单元 Unit 1: morning, wake；句型 How's the weather in the morning? - It is sunny. / I wake up in the morning.；故事：起床、问天气、洗脸、喝牛奶、出门野餐 / 认一认 / 听一听 / 说一说 / 翻一翻 / 家庭活动：重看故事、听 What do you do in the morning? 说说自己早上做什么)
- [x] S1-Pudding 6课数据 (课堂儿歌 Do You Like Pickle Pudding?: pickles, pudding, mushrooms, popsicles, sushi, smoothie, cauliflower, cupcakes 及四种组合；句型 Do you like pudding? / Yes, I do. / No, I don't. Yucky!；歌词不照搬，编成熊妈妈端菜的问答故事 / 认一认 / 听一听（组合和拆开的两样听辨）/ 看小熊表情替它回答 / 翻一翻 / 家庭活动：拿歌里的食物问家人 Do you like ...?)
- [x] S1-Delivery 12课数据 (交通主题，故事书 Happy Delivery。Unit 1-2: deliver, bus, train, rocket, motorcycle, comb；句型 I am going on a delivery. / I am taking a bus. / I am taking a train.；故事：小熊坐公交、火车、摩托车和火箭给狮子送梳子 / 认一认 / 听一听 / 说一说 / 翻一翻 / 复习单词和句子。Unit 3: scarf, truck, ship；句型 This scarf keeps me warm. / I am taking a truck. / What a nice ship!；故事：天冷围上围巾、坐卡车、海边看轮船 / 认一认 / 听一听 / 说一说 / 翻一翻 / 复习)。这三个主题的图片用 `node tools/generate_cards.cjs <theme>` 渲染，音频用 `python3 tools/generate_theme_audio.py <theme>` 生成，内容都在 `src/data/<theme>.json`
- [x] S1-Sun 6课数据 (课本 Good Morning, Sun 单元 Unit 1: sun, cloud；句型 Good morning! / I can see five clouds.；故事：妈妈叫醒小熊、和太阳互道早上好、看见一朵云、数五朵云 / 认一认 / 听一听 / 数一数（数云、How many clouds can you see?、What do you say in the morning?）/ 翻一翻 / 家庭活动：重看故事、读新词、听 What can you see? 说句子)。图片和音频的生成方式同 Picnic
- [x] S1-Shapes 7课数据 (课堂儿歌 The Shape Song #1: circle, diamond, heart, square；句型 Can you make a circle? / Can you find a diamond? / Can you make a square? / Can you find a heart?；歌词不照搬，故事放在小熊家里：两臂围圈像挂钟、风筝是菱形、空中画正方形像三明治、心形气球送妈妈 / 认一认 / 听一听 / 家里找一找（挂钟、风筝、三明治、气球和四种形状的饼干里找同一形状）/ 做一做（听 Can you make a ...? 用手比形状）/ 翻一翻（形状配东西、配饼干）/ 家庭活动：轮流问 Can you find a ...? 在家里找形状、一起用手比)。图片和音频的生成方式同 Picnic
- [x] S1-Bell 7课数据 (课堂儿歌 Jingle Jingle Little Bell: bell, high / low, fast / slow, here / there；句型 Ring it fast. Ring it slow. / Ring it high. Ring it low. / Ring it over here. Ring it over there.；歌词不照搬，故事放在小熊家客厅：妈妈拿出小铃铛，一句一句说，小熊照着摇 / 认一认 / 听一听 / 快还是慢（只听铃声分快慢）/ 说一说 / 翻一翻（一样的两张、相反的一对）/ 家庭活动：假装摇铃做动作、轮流问 Ring it fast or slow?)。铃声由真实雪橇铃录音按节奏拼成（`tools/bell_sounds.py`，出处在 `tools/animal-sounds/README.md`），图片和音频的生成方式同 Picnic
- [x] S1-Christmas 7课数据 (课堂儿歌 What Do You Want for Christmas?: train, robot, teddy bear, Santa, rocket；句型 What do you want for Christmas? / I want a train. / I want a robot. / Santa!；歌词不照搬，故事放在圣诞夜小熊家客厅：雪橇铃响圣诞老人进门，一样一样问小熊想要什么，玩具出现在小熊的想法泡泡里 / 认一认 / 听一听 / 说一说 / 找一找（听对话在圣诞树下点玩具）/ 翻一翻（一样的两张、玩具配愿望）/ 家庭活动：轮流问 What do you want for Christmas?、挑一样玩具写进给圣诞老人的愿望单)。图片和音频的生成方式同 Picnic，雪橇铃同 Bell
- [x] 自然拼读第 1 单元 7课数据 (s a t p i n，课程设计见 `docs/phonics-curriculum.md`；每课按复习、新内容、认词、合音（跟我练/自己试）、拆音或拼词循环：认识 s a t p / 认识 i n / a 还是 i / 拼一拼 / 自己拼 / 故事 Nat and Pip / 单元小测)
- [x] 小熊生活岛另有 62 节课程、522 个活动环节、523 段英文提示音；保留装篮、分类、排序、涂色、寻物、记忆、穿戴、配餐和动作编排，新增位置搬家、合照、形状小屋及派对图画工坊；表达沿用实际穿搭、动作、餐点、位置与作品，个人心情及自由选择不设标准答案，节奏模仿与车声不视作独立英语听懂证据；复习最多穿插一个独立动手任务，原课程完成记录兼容；玩法与维护说明见 `docs/life-island.md`，运行 `npm run test:adventure` 验证内容资源、操作判定和复习记录边界
- [x] 勋章系统数据配置 (14个勋章)
- [x] 贴纸系统数据配置 (21+贴纸)
- [x] 自动勋章解锁机制
- [x] 课程数据重构：按主题拆分至 `src/data/lessons/*` 并在 `src/data/lessons.ts` 聚合

### 阶段七：字母主题 (2026-08-07)
- [x] **S1-Letters 6 课**（L1 A-E / L2 F-J / L3 K-O / L4 P-T / L5 U-Z / L6 A-Z 综合复习），共 80 关
- [x] **六类关卡形态**：听音选大写、听音选小写、大小写互找、听大小写指令、看字母选声音、例词首字母
- [x] **易混字母隔离** - b/d、p/q、m/n、u/v/w 在 L1-L5 不互为干扰项，L6 专门做对比
- [x] **不使用 drag-match** - 大小写配对改为"看一张卡、点一张卡"的选择式
- [x] **ListenTap 支持 promptImage** - 对齐 MultipleChoice，用于配对题显示题干字母卡
- [x] **修复主题解锁回归** - 自身已有进度也算解锁，避免在主题列表中间插入新主题时锁住老用户已学的主题
- [x] 素材生成脚本 `tools/generate_letters_images.py`（59 SVG）、`tools/generate_letters_audio.py`（140 mp3）

### 阶段六：Bug修复与优化 (2025-12-31)
- [x] **修复 Drag-Match 完成后崩溃** - 添加 currentStage 安全检查
- [x] **修复 TypeScript 编译错误** - Date 类型转换和未使用变量
- [x] **选项随机化** - ListenTap 和 MultipleChoice 使用 Fisher-Yates 算法
- [x] **数组工具函数测试** - 完整的单元测试覆盖

---

## 📊 项目统计（2026-08-07 更新）

- **总文件数**: 30+ 个 TypeScript/TSX 文件
- **代码行数**: 约 5000+ 行
- **组件数量**: 17 个
- **页面数量**: 6 个
- **状态Store**: 2 个
- **课程数据**: **165 课** (Numbers 7 + Letters 8 + Colors 7 + Animals 7 + Farm 7 + Fruits 7 + Social 7 + Body 7 + Family 12 + Things 7 + Pet 6 + Habit 4 + Seasons 12 + Bingo 6 + Marriage 5 + House 7 + Market 13 + AnimalBand 7 + Hear 7 + Water 7 + PlayColors 8 + Phonics 1 7)
- **交互类型**: **16 种** (全部完成，含拼读用的 blend、build-word 和购物清单 shopping-list)
  - Listen-Tap (听音选图)
  - Multiple-Choice (多选题)
  - Drag-Match (拖拽匹配)
  - Voice-Repeat (语音跟读)
  - Animal-Identification (动物识别)
  - Flash-Cards (单词卡点读)
  - Memory-Match (翻牌配对)
  - Story (故事动画)
  - Photo-Tap (全家福点人)
  - Count-Tap (点着数数)
  - Find-All (一堆里找出所有目标)
  - Paint (选颜料给图上色)
  - Tap-Spot (在大图上点出说到的位置)
  - Shopping-List (挑几样想要的东西写到购物清单上，不分对错)
- **音频/图片资源**: 覆盖 Numbers、Letters、Colors、Animals、Farm、Fruits、Social、Body、Family、Things、Pet、Habit、Seasons、Bingo、House、Market、Hear、Water、PlayColors 主题所需的核心素材
- **完成度**: **~70%** (核心功能完整，内容待扩展)

---

## 🚧 待实现的功能

### 高优先级 (P0)
1. **剩余 S1 课程内容** (待开发主题)
   - [x] S1-Social 7课 (9 个礼貌用语，含 you're welcome / that's OK 的应答)
   - [x] S1-Body 7课 (12 个身体部位)
   - [x] S1-Family 12课 (dad, mom, brother, sister, baby, grandpa, grandma, uncle, aunt, family；儿歌 The People in My Family 加 mommy, daddy, cousin)
   - [x] S1-Things 7课 (10 样东西)
   - [x] S1-Letters 8课 (A-Z 认读、大小写辨析、音形对应、字母歌、找一找)
   - [ ] S1-Vehicles 2课 (car, bus, train, plane, bike)

2. **Bug修复与优化**
   - [x] Drag-Match 完成后崩溃 (已修复 2025-12-31)
   - [ ] 语音识别准确率优化
   - [ ] 移动端触摸响应优化
   - [ ] 首屏加载时间优化 (目标 < 3s)

### 中优先级 (P1)
   - [ ] 时间跟踪功能
   - [ ] 暂停/继续功能
   - [x] 课程进度保存（已有基础实现）

6. **复习系统**
   - [ ] 错题记录
   - [ ] 间隔复习提示
   - [ ] 复习岛功能实现（ReviewPage已创建占位）

7. **音频资源**
   - [x] 准备真实音频文件（已生成34个MP3文件，慢速+自然女声）
   - [ ] 音频预加载优化
   - [x] 音频播放错误处理（AudioPlayer已实现）

8. **视觉资源**
   - [x] 主题图标和插图（已生成20个SVG图标）
   - [ ] 奖励动画 (Lottie)
   - [ ] 角色形象设计

### 低优先级 (P2)
9. **设置功能**
   - [ ] 音量控制
   - [ ] 语速调整
   - [ ] 字幕开关

10. **性能优化**
    - [ ] 懒加载路由
    - [ ] 图片优化
    - [ ] 代码分割

11. **测试**
    - [ ] 单元测试
    - [ ] E2E 测试
    - [ ] 儿童可用性测试

12. **部署**
    - [ ] 构建优化
    - [ ] CDN 配置
    - [ ] 部署到生产环境

---

## 📦 项目结构

```
src/
├── components/           # 组件
│   ├── ui/              # 基础UI组件 ✅
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   └── ProgressBar.tsx
│   ├── interactions/    # 交互组件 ✅
│   │   ├── ListenTap.tsx ✅
│   │   ├── MultipleChoice.tsx ✅
│   │   ├── DragMatch.tsx ✅
│   │   ├── VoiceRepeat.tsx ✅
│   │   └── AnimalIdentification.tsx ✅
│   ├── AudioPlayer.tsx  ✅
│   └── ErrorBoundary.tsx ✅
├── pages/               # 页面 ✅
│   ├── HomePage.tsx
│   ├── LearningMapPage.tsx
│   ├── LessonPage.tsx
│   ├── RewardPage.tsx
│   └── ReviewPage.tsx
├── stores/              # 状态管理 ✅
│   ├── userStore.ts
│   └── gameStore.ts
├── data/                # 数据 ✅
│   ├── lessons/         # 按主题拆分的数据模块 (numbers/colors/animals/farm/fruits)
│   ├── lessons.ts       # 聚合入口，导出查询方法
│   └── rewards.ts       # 勋章和贴纸配置
├── utils/               # 工具函数 ✅
│   ├── array.ts         # 数组操作 (shuffleArray)
│   └── array.test.ts    # 单元测试
├── types/               # 类型定义 ✅
│   └── index.ts
├── routes/              # 路由配置 ✅
│   └── index.tsx
├── App.tsx             ✅
├── main.tsx            ✅
└── index.css           ✅
```

---

## 🚀 快速开始

### 安装依赖
```bash
npm install
# 或
yarn install
```

### 开发模式
```bash
npm run dev
# 或
yarn dev
```

### 构建生产版本
```bash
npm run build
# 或
yarn build
```

---

## 📝 开发注意事项

### 儿童友好设计原则
1. **触摸目标尺寸**: 所有按钮最小 56dp
2. **容错机制**: 2次错误后显示提示，4次错误自动通过
3. **反馈动画**: 300-600ms，避免超过1秒
4. **圆角设计**: 所有交互元素 ≥12px 圆角
5. **语音优先**: 每个问题都提供音频播放按钮

### 数据配置规范
- 课程ID格式: `s{level}-{theme}-{order}` (例: s1-numbers-1)
- 音频路径: `/audio/s{level}/{theme}/{filename}.mp3`
- 图片路径: `/images/{theme}/{filename}.svg`

### 状态管理
- 用户状态: `useUserStore` (持久化到 localStorage)
- 游戏状态: `useGameStore` (会话临时状态)

---

## 🎯 下一步计划

### 立即行动 (本周)
1. 完成 Social 主题 3 课内容（高频日常用语）
2. 优化首屏加载时间（资源预加载）
3. 移动端触摸体验优化

### 短期计划 (1-2周)
1. 交付 Social 主题 3 课并启动 Body/Family 课程编写
2. 实现复习系统基础功能
3. 添加音效系统（背景音乐+音效分层）

### 中期计划 (1个月)
1. 完成全部 S1 课程内容 (27课)
2. 性能优化和 PWA 支持
3. 内部测试和 UX 调整

---

## 🐛 已知问题

### 已修复
- [x] Drag-Match 完成后页面崩溃 (2025-12-31 修复)
- [x] TypeScript 编译错误 (2025-12-31 修复)
- [x] ListenTap/MultipleChoice 选项顺序固定 (已实现随机化)

### 待修复
- [ ] 首屏加载时间较长 (~5s)
- [ ] 语音识别在某些设备上准确率低
- [ ] 移动端触摸区域偶尔不响应

---

**当前版本**: v0.3.0 (核心功能完整，内容开发中)  
**最后更新**: 2026-08-07
