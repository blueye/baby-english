# 自然拼读课程设计（4-6 岁，已认识字母）

本文是自然拼读线的总体设计和实现约定，后续单元按这里的顺序和模板实现。第 1 单元（s a t p i n）已实现，见第 6 节。

## 1. 对象和目标

- 对象：4-6 岁、母语为中文的孩子，已经会唱字母歌、认识 26 个字母的名字和大小写，英语词汇量有限（本应用 S1 各主题的词）。
- 目标：到 6 岁左右能独立读出 CVC 词（cat、pig）、带辅音组合和双字母组合的词（ship、frog、hand），开始学长元音（cake、tree），能读简单的可拼读句子和小书。
- 自然拼读教的是「看到字母组合 → 读出音 → 拼成词」（解码，blending）和反过来「听到词 → 拆成音 → 写出字母」（编码，segmenting），不是背单词。

## 2. 参考的专门课程和研究

- Jolly Phonics（英国，Lloyd 与 Wernham）：42 个音分 7 组，第 1 组是 s a t i p n；每个音配一个小故事和一个动作，强调五项技能：学字母音、写字母、拼读、听音拆词、认读不规则词（tricky words）。
- Letters and Sounds（英国教育部 2007）及其修订版 Little Wandle Letters and Sounds Revised（2021 年经英国教育部认证）：第 1 阶段是听音训练（押韵、首音、口头拼读），第 2 阶段从 s a t p / i n m d / g o c k / ck e u r / h b f l ff ll ss 开始，第 3 阶段学 j v w x y z qu 和双字母组合（ch sh th ng，ai ee igh oa oo ar or ur ow oi ear air er），第 4 阶段学辅音连缀（CCVC、CVCC），第 5 阶段学同一个音的其他拼法。
- Oxford Phonics World（牛津，美式发音，国内培训机构用得最多）：5 级，依次为字母音、短元音（按词族 -at -an -ig……）、长元音（magic e）、辅音连缀、字母组合。
- 研究结论：美国国家阅读小组报告（NRP 2000）发现系统的拼读教学对幼儿园到一年级效果最好，听音训练和字母结合起来效果最好；英国 Rose 报告（2006）推荐系统的合成拼读（systematic synthetic phonics）；Ehri 的阅读发展阶段说明孩子从「看图猜词」到「部分字母」再到「完整解码」，需要每个音都对应上。

本课程的顺序采用 Jolly Phonics / Letters and Sounds 的「先学高频音、6 个音之后就拼读」，单元结构参考 Oxford Phonics World 的「字母音 → 短元音 → 辅音组合 → 连缀 → 长元音」，发音用美式（与应用里其他主题的 en-US 语音一致）。

## 3. 怎么学：设计原则

1. 字母名和字母音分开：孩子已经知道 S 叫 "ess"，拼读要的是它的音 /s/。每个音的口诀都是「S says /s/, /s/, sun!」，把已经会的字母名接到新的字母音上。元音 a、i 的名字（/eɪ/、/aɪ/）和短音（/æ/、/ɪ/）差得最远，要特别说清楚；到第 10 单元（magic e）时，「元音读它的名字」反而成了长元音的记法。
2. 发纯音：/s/ 是「嘶」不是「斯」，/t/ 是短促的「t」，不带后面的「呃」（不读 "tuh"）。能拖长的音（s m n f l r 和元音）可以拖长，便于拼读时连起来。
3. 尽早拼读：学完 s a t p 四个音就能拼 tap、pat，第 1 课就开始拼读；学完 s a t p i n 能拼 30 多个词，而不是先学完 26 个字母。
4. 先听后看：口头拼读（「机器人说话」p - i - n → pin）和听首音（什么东西以 /s/ 开头）不看字母，先训练耳朵，再到看字母拼读。
5. 先认词义再拼读：中国孩子拼出一个不认识的词没有意义，所以只选画得出来、孩子能理解的词；每个词在拼读题之前先出现一次（认词动画：读词、用词说一句，动作词由小熊示范），孩子选错时才分得清是没拼出来还是不认识这个词。答对后都读出这个词，把声音、字母和图对上。
6. 每课都是一个完整的小循环：复习旧音 → 少量新音或新词 → 合音 → 拆音或拼词（参考 UFLI Foundations 的课时结构），而不是一课只练一种技能；新课的干扰项里混进之前学过的音。
7. 示范和独立分开：「跟我练」示范每一步（点字母听音、点箭头听合音，再选图），不计分；「自己试」先让孩子自己拼、自己选，整词读音要点「听一听」才播放，算一次提示，选完才揭示读音。拼词也分「跟我拼」（填错的字母放不进去）和「自己拼」（先点圆点拆音，再自由摆字母、检查、自己改）。
8. 读的文本不超出教过的内容：故事只用练过的三个音的词（Nat sat. Pip sat in a pan.），不带还没教的词尾 -s；认读词 a 在故事前单独教，用一颗心标出它特殊的部分（读 /ə/ 不读 /æ/）。
9. 针对中国孩子的难点：短元音分不清（a/e、i/ee）、词尾辅音后加「呃」（dog-uh）、v/w、th、l/r，部分南方地区 n/l 不分。这些都安排成最小对立的听辨练习（pan/pin、bed/bad）。
10. 星星做鼓励，掌握度另外记：星星按过程计算（`src/utils/scoring.ts`，用了提示的关最多半分）；练习记录（`src/utils/practice.ts`）分字母音、合音、拆音、拼词四项，记独立一次做对、提示次数和练习的日期，在不同的两天里都做到 80% 以上才算掌握，没掌握的第二天提示复习。单元末的小测用整个单元没出现过的词，最好隔天做。每天 1 课（5-10 分钟）。
11. 不规则词（tricky words）单独认读：the、I、to、no、go 等不能完全拼读的高频词，每个单元加 2-5 个，整词认读。

## 4. 总体进度

| 阶段 | 单元 | 内容 | 例词 | 认读词 | 建议年龄 / 时长 |
|---|---|---|---|---|---|
| 1 字母音与 CVC | 1 | s a t p i n | ant pan pin tin tap nap sit sip pat pit | a | 4 岁起，2 周 |
| | 2 | m d g o c k ck | cat cap map mop dog dig pig pot top kid sock | the, to, I | 2 周 |
| | 3 | e u r h b f l，ff ll ss | bed red hen pen bus sun cup bug hat bat fan leg bell doll | no, go, into | 3 周 |
| | 4 | j v w x y z zz qu | jam jet van vet web wig box fox six yes zip buzz quiz | he, she, we, me, be | 2 周 |
| | 5 | CVC 熟练：按元音分词族、押韵、可拼读句子 | cat hat mat / pig dig wig / The cat sat on a mat. | was, you, they, my, all, are | 3 周 |
| 2 双字母组合 | 6 | sh ch th ng nk | ship fish chip chin thin bath this ring king pink | said, have, like, so, do | 3 周 |
| | 7 | wh、ff ll ss zz 复习、复数 -s/-es | when whip; cats dogs boxes | some, come, were, there | 2 周 |
| 3 辅音连缀 | 8 | 词首连缀 st sp sn sl sw sm sk / bl cl fl gl pl / br cr dr fr gr pr tr | stop spin snap swim flag clap plum frog crab drum trip | little, one, what, when | 3 周 |
| | 9 | 词尾连缀 -nd -nt -mp -nk -st -sk -lt -lk -ft -lp | hand pond tent jump lamp desk nest milk belt gift | out, oh, their, people | 3 周 |
| 4 长元音 | 10 | magic e：a_e i_e o_e u_e | cake gate snake bike kite five bone rose cube tube | 5.5 岁起，3 周 |
| | 11 | ee ea，ai ay | bee tree sheep seat leaf rain tail snail play day | 3 周 |
| | 12 | oa ow，igh ie，oo ue ew（长 oo），oo（短 oo） | boat goat snow night light pie moon blue new book foot | 3 周 |
| | 13 | ar or，er ir ur | car star farm fork horn her bird girl nurse turtle | 3 周 |
| 5 其他组合 | 14 | ou ow，oi oy，aw au，air ear | house mouse cow owl coin boy saw paw chair ear | 6 岁起，3 周 |

阶段 1 约 3 个月，阶段 2-3 约 3 个月，阶段 4-5 约 4 个月；按孩子掌握情况调整，不赶进度。

## 5. 单元模板

每个单元 7 课左右，每课按「复习旧音 → 少量新内容 → 认词 → 合音（先跟我练、再自己试）→ 拆音或拼词」排；前几课新内容多，后几课自己试和自己拼多，倒数第二课是认读词和故事，最后一课是单元小测。可用的关卡和它记在哪项技能下：

| 关卡 | 技能 | 关卡类型 | 说明 |
|---|---|---|---|
| 本音动画、点读卡 | — | story、flash-cards | 口诀 + 主角做出这个音的样子；字母卡听纯音，例词卡听 "/s/, /s/, sun"。不计分 |
| 听音选字母、听首音、找一找 | 字母音 | listen-tap、find-all | 听纯音选字母；哪个图以这个音开头；8 张图里找出所有以它开头的 |
| 认词 | — | story（认词动画） | 拼读前先认识词义，动作词由小熊示范。不计分 |
| 机器人说话 | 合音 | listen-tap（labels: 'hide'） | 听分开读的 "p - i - n"，选图，不看字母 |
| 拼一拼·跟我练 | — | blend（mode guided） | 点每个字母听音，点箭头合音，再选图。示范，不计分 |
| 拼一拼·自己试 | 合音 | blend | 图片一开始就在，自己拼、自己选；听整词算提示 |
| a 还是 i | 拆音 | build-word（只空元音） | 听出词中间的元音，中国孩子最难的短元音单独练 |
| 拼写·跟我拼 | 拼词 | build-word | 按顺序填，填错的字母放不进去 |
| 拼写·自己拼 | 拼词 | build-word（mode independent） | 先点圆点拆音，再自由摆字母，检查后自己改 |
| 认读词 | — | flash-cards | 一颗心标出特殊的部分，再听它放进短语里怎么读 |
| 故事、图片配单词 | — | story、memory-match | 可拼读小故事；翻牌把图片和只有字母的单词卡配对 |
| 单元小测 | 各项（unseen） | listen-tap（单词卡）、build-word | 整个单元没出现过的词，听词选单词卡、补元音、自己拼 |

拼读题的干扰项要和目标词只差一两个音（pin 配 tin、pit），逼着孩子每个音都听、都看；还没学几个词时用例词图做干扰项。

## 6. 第 1 单元：s a t p i n（已实现）

- 课程数据：`src/data/lessons/phonics1.ts`，主题 id `phonics1`，课程 id `s1-phonics1-1` … `s1-phonics1-7`。
- 入口：首页的「自然拼读」进入单独的拼读地图（`/phonics`，`src/pages/PhonicsMapPage.tsx`），按阶段列出全部 14 个单元，还没做的显示「即将推出」；第一单元随时可进，后续单元在前一单元有进度后解锁。单元列表在 `src/data/themes.ts`：`PHONICS_STAGES` 是全部单元学的音，`PHONICS_THEMES` 是已实现的单元（第 n 个单元的主题 id 是 `phonics{n}`）。
- 共享数据：`src/components/story/phonicsThings.ts`（音、例词、单词和认词的句子、单元小测的新词 `UNSEEN_WORDS`、认读词 `TRICKY_A`、故事、口诀时间轴 `CHANT_AT`）。
- 图：`src/components/story/phonicsObjects.tsx`（例词和单词的图，动作词由小熊演），`tools/phonics-cards.tsx` + `tools/generate_phonics_images.cjs` 渲染到 `public/images/phonics/`；字母选项复用字母主题的 `public/images/letters/lower-*.svg`。
- 动画：`src/components/story/phonicsScenes.tsx`，6 段本音动画（太阳升起、蚂蚁跳、小熊敲鼓、泡泡破、瓢虫钻进冰屋、小鸟哼歌）、10 段认词动画（`WORD_SCENES`：小熊坐下、小口喝、拍小狗、敲鼓、睡觉……）和故事 "Nat and Pip" 6 幕，注册在 `src/components/story/index.ts`（`phonics-sound-*`、`phonics-word-*`、`phonics-nat-*` 等）。
- 音频：`tools/generate_phonics_audio.py` 生成到 `public/audio/s1/phonics1/`，方法见第 8 节。

| 课 | 标题 | 关卡 |
|---|---|---|
| 课 | 标题 | 关卡（复习 → 新内容 → 认词 → 合音 → 拆音/拼词） |
|---|---|---|
| 1 | 认识 s a t p | 本音动画 s a t p → 点读卡 → 听音选字母 3 题 → 听首音 2 题 → 认词 tap pat → 机器人说话 tap → 跟我练 tap → 自己试 pat → 跟我拼 tap pat |
| 2 | 认识 i n | 复习选字母 a → 本音动画 i n → 点读卡 → 选字母 i n → 听首音 i → 认词 pin tin sit pit → 机器人说话 pin sit → 跟我练 tin → 自己试 pin pit → 跟我拼 sit pin tin |
| 3 | a 还是 i | 找一找 /s/ → 认词 nap pan sip ant → 机器人说话 nap sip → 跟我练 pan → 自己试 nap sip ant → 补元音 pan pin pat pit → 跟我拼 nap pan |
| 4 | 拼一拼 | 找一找 /n/ → 选字母 p i → 机器人说话 tin → 自己试 sit tap pan tin nap → 补元音 sit nap → 跟我拼 pin sip ant |
| 5 | 自己拼 | 找一找 /t/ → 自己试 pit sip → 补元音 tap sip → 自己拼 sit pan tin nap pit sip |
| 6 | 故事 Nat and Pip | 认读词 a（a tin / a pan / a pin）→ 6 幕故事 → 2 轮图片配单词翻牌 |
| 7 | 单元小测 | 选字母 n a → 听词选单词卡 tip nip tan sap（新词）→ 补元音 nip → 自己拼 tip tan（新词），不示范，建议隔天做 |

故事 6 句：Nat sat. / Nat sat in a tin. / Pip sat in a pan. / Tap! Tap! Tap! / Pat, pat, pat. / Nap, Nat! Nap, Pip!。除了故事前单独教的认读词 a，全是练过的三个音（或两个音）的词，不带词尾 -s。

## 7. 后续单元的数据

实现时每个单元一个 `phonicsN.ts`；第 2 单元开始前，把 `phonics1.ts` 里的关卡构造函数（soundStory、soundCards、whichLetter、firstSound、soundHunt、meetWords、robotTalk、blend、readCheck、middleSound、spell、trickyWord、storyStage、wordMemory）挪到共用模块，`phonicsThings.ts` 也按单元拆分（`Sound` 类型扩成全部字母和字母组合）。每个单元都要准备：认词的句子（动作词配动作动画）、3-4 个整个单元不出现的小测新词、认读词卡，以及只用练过的词写成的故事。

### 第 2 单元：m d g o c k ck

- 例词：m monkey（动物主题已有）、moon、mouse（宠物主题已有）；d dog（宠物）、duck（农场）、dad（家庭）；g goat（农场）、gift、girl；o octopus、ox、olive（美式短 o 是 /ɑ/）；c cat（宠物）、cow（农场）、cup（物品）；k kite、kid、kiwi（水果）；ck 只在词尾：duck、sock。
- 可拼读、能画的词：cat cap can map mat man mop dog dig pig pot top cot kid kit sock kick dot nod pod。
- 要讲清楚：c 和 k 发同一个音 /k/；短元音后面的 /k/ 在词尾写 ck；g 这里只发硬音 /g/。
- 故事构想：小狗 Dot，只用三个音的词（Dot can dig. Dot sat on a mat. Pip got a cap.）；第 2 单元还没教词尾 -s 和 is、has 里读 /z/ 的 s，先别用。
- 认读词：the、to、I。

### 第 3 单元：e u r h b f l，ff ll ss

- 例词：e egg、elephant（动物）、elbow；u umbrella（字母主题已有）、up、under；r rabbit、red（颜色）、rain；h hat（物品）、hand（身体）、horse（农场）；b ball、banana（水果）、bear；f fish（宠物）、fan、foot（身体）；l lion（宠物）、leg（身体）、lemon（水果）。
- 可拼读、能画的词：bed red hen pen net ten leg peg bus sun cup rug bug hut hug mud nut hat bat fan fin fig log lid lip hop hot bell doll hill kiss puff。
- 中国孩子的难点：e 和 a 分不清（bed/bad、pen/pan、ten/tan），加一课「a 还是 e」；l 和 r（leg/red），部分地区 n 和 l（net/let），做最小对立听辨。
- 规则：短元音后词尾的 f、l、s 双写（off、bell、kiss）。
- 认读词：no、go、into。

### 第 4 单元：j v w x y z zz qu

- 例词：j jam、jet、juice（字母主题已有）；v van（字母主题已有）、vet、vest；w web、wig、window；x 在词尾：box、fox、six；y yak、yo-yo、yellow（颜色）；z zebra（动物）、zip、zoo；qu queen（字母主题已有）、quilt、quack。
- 可拼读、能画的词：jam jet jug van vet web wig wet box fox six mix yes yum zip zap buzz fizz quiz。
- 要讲清楚：x 读 /ks/；q 后面总跟 u，qu 读 /kw/；v 要咬下唇（中国孩子常把 v 读成 w）。
- 认读词：he、she、we、me、be。

### 第 5 单元：CVC 熟练和句子

- 按元音分词族：-at -an -ap -ag -ad，-it -in -ip -ig，-ot -op -og，-et -en -ed，-ut -un -ug -up。
- 新课型建议：押韵配对（哪个词和 cat 押韵）、换首字母（cat → hat → mat，词梯）、读句子选图（The dog is in the box.）、可拼读小书（4-6 页，每页一句）。
- 认读词：was、you、they、my、all、are。

### 第 6-7 单元：双字母组合

- sh ch th ng nk：ship shop fish dish shell，chip chin chop chick rich，thin thick moth bath（th 清音 /θ/）、this that them（浊音 /ð/），ring king sing long，pink sink wink bank。
- wh（美式读 /w/）：when whip whale；复数 -s（cats 读 /s/、dogs 读 /z/）、-es（boxes、foxes）。
- 拼读界面：两个字母一个音时，字母下面画一条横线代替两个圆点（数据上已经支持：`Grapheme.text` 可以是 "sh"）。
- 难点：th 常被读成 s、f、z、d，要看嘴型（舌尖放在上下牙之间）。

### 第 8-9 单元：辅音连缀

- 词首：stop step spin spot snap slip swim smell skip，flag flat clap clip plum plug black glad，frog crab drum dress grin trip twin。
- 词尾：hand sand pond tent hunt jump lamp camp pink desk nest best milk belt gift help plant stamp。
- 难点：中国孩子会在两个辅音之间加元音（s-uh-top）或丢掉词尾辅音（han for hand），拼读时从能拖长的音开始（sss-top），拼写格子增加到 4-5 个。

### 第 10-14 单元：长元音和其他组合

- magic e：cap → cape、kit → kite、hop → hope、tub → tube，「词尾的 e 不发音，让前面的元音读它的名字」——孩子早就会的字母名在这里派上用场。建议新关卡：给词加上 e，看词和图一起变。
- ee ea / ai ay / oa ow / igh ie / oo ue ew / ar or / er ir ur / ou ow / oi oy / aw au / air ear：每组配 6-10 个能画的词（bee tree sheep seat leaf，rain tail snail train play day，boat goat coat snow，night light pie tie，moon spoon blue new，car star farm fork horn，her bird girl nurse，house mouse cow owl，coin boy toy，saw paw，chair ear）。
- 同一个音的不同拼法（ai/ay、oa/ow）一次只引入一种，熟练后再对比。

## 8. 实现说明

### 字母音的音频

edge-tts 不能单独读一个字母音（"Sss" 会读成 "ess ess ess"），也不接受自定义 SSML 的 phoneme 标签。`tools/generate_phonics_audio.py` 的做法：

1. 用慢速（-45%）读一个承载词，再从信号里切出目标音：清辅音取词首到元音浊音开始（/s/ 取自 sun，/t/ 取自 tub，/p/ 取自 pot）；元音取 p_t 词里最长的浊音段，去掉前后 30 ms 左右的过渡（/æ/ 取自 pat，/ɪ/ 取自 pit）；鼻音取元音后 500-3000 Hz 能量骤降的鼻音段（/n/ 取自 tin）。
2. 每段切出来的音先做声学检查再写文件：浊音占比、频谱重心、时长，元音还要检查前两个共振峰（/æ/ F1 750-1050、F2 1700-2300 Hz，/ɪ/ F1 380-600、F2 2000-2700 Hz，女声），鼻音检查 500-3000 Hz 能量占比。检查不过直接退出，避免把错的音教给孩子。当前实测值：/s/ 重心 9.2 kHz、/t/ 7.2 kHz、/p/ 1.2 kHz，/æ/ F1 887 / F2 2005，/ɪ/ F1 490 / F2 2313，/n/ 中频占比 0.01。
3. 能拖长的音用 ffmpeg atempo 拉长（不变调），塞音保持短促。/p/ 和 /n/ 是从一组候选（不同声音、不同来源词、不同处理）里按听感选的：/p/ 用 Ava 读的 "pot"，保留爆破、把后面的气流延长到 100 ms 并调响（TTS 的送气只有 55 ms 左右，单独播放听不清；气流要取自后元音前，取自 "pan" 会集中在 2 kHz 附近、被听成 t 或 k，低频也不能滤掉）；/n/ 取自 Lingua Libre 上 Grendelkhan 录的真人 "pin" 词尾（CC0，源文件和出处在 `tools/phonics-sources/`），因为 TTS 句末的 /n/ 带拖尾，再把 700 Hz 以上提高约 9 dB，让手机和笔记本的小喇叭也放得出来。以字母音开头的文件（字母音、例词、选字母、机器人说话、拼写完成等）前面留 0.2 秒空白，有的手机、蓝牙音箱和浏览器会吞掉播放开头，正好吞掉 /p/、/t/ 的爆破。
4. 口诀、机器人说话、拼写完成等组合音频在 numpy 里按时间轴拼接，各段统一到 -20 dBFS 左右的响度。字母名用拼写形式（Ess、Ay、Tee、Pee、Eye、En），因为单独的 "A says" 可能被读成 "uh says"。

验证经验：多语种音素识别模型（wav2vec2-lv-60-espeak-cv-ft）和 Whisper 都不适合判断单独的字母音和单个词（会把 nap 听成 now、tin 听成 10），只能用作参考；把切出的音无间隔拼起来（s+a+t）再识别，结果与 TTS 读的整词一致，说明音段是对的。最终仍需要家长或老师用耳朵抽查，必要时用真人录音替换同名的 `sound-*.mp3`。

后续单元要加的音：清擦音（f h sh th）和清塞音（k c ch）沿用现有规则；浊塞音（b d g j）、近音（l r w y）、浊擦音（v z th）的边界不能靠浊音判断，需要新的切分规则（如按 500-3000 Hz 能量跳变找除阻点，取除阻后 20-30 ms），或者改用 CTC 强制对齐，或者真人录音。

### 关卡类型

- `blend`（`src/components/interactions/BlendWord.tsx`）：字母下有 sound button 圆点，点字母听它的音。`mode: 'guided'`（跟我练）时下一个该点的字母跳动，点箭头后字母合拢并播放 `wordAudio`（慢读 + 正常读），然后才出现图片；其他（自己试）图片一开始就在，整词读音只有点「听一听」才播放，算一次提示（`onComplete(mistakes, hints)`），选对或错满 3 次后才揭示读音。
- `build-word`（`src/components/interactions/BuildWord.tsx`）：图片（可省略，单元小测的新词没有图）+ 提示音，一格一个音，`blanks` 指定要填的格子（只空元音时就是听元音练习），`tiles` 是干扰字母块。默认（跟我拼）点字母块先听音，按从左到右的顺序填，填错的放不进去；`mode: 'independent'`（自己拼）先依次点格子下的圆点拆音，再自由摆字母、点格子里的字母拿回来，摆满后检查，不对的格子变红，错满 3 次给出答案。
- 计分（`src/utils/scoring.ts`）：`mode: 'guided'` 的关不计分；用了提示的关最多 0.5 分。
- `listen-tap` 有 3 个选项时排成一行，答对后读出这个选项（单词、字母音）再进下一关。
- 元音统一红色、辅音蓝色（关卡、单词卡、字母牌一致）。
- 字母字形统一用 Andika Bold（SIL 为初学阅读设计的字体，单层的 a 和 g、带弯钩的 t、带尾巴的 l）。图片里的字母（字母主题的字母卡、拼读的单词卡）画成轮廓，因为 `<img>` 里的 SVG 只能用系统字体，有的系统回退到 Century Gothic，t 没有弯钩；轮廓由 `tools/generate_letter_glyphs.py` 生成到 `tools/letter-glyphs.json`。页面上的拼读字母（拼一拼、拼写、地图上的音）用同一个字体的字母子集 `public/fonts/andika-bold-letters.ttf`（Tailwind 的 `font-letters`），放在本地，不依赖外网字体服务。
- 标签：`labels: 'hide'` 去掉图下的字（会泄露答案时，比如机器人说话、听词选单词卡）；`labels: 'quiet'` 图下写小字给陪着的大人看（听首音、找一找，找一找还有「遮住单词」按钮）。

### 练习记录

- 每个拼读关卡用 `skill` 标出练的是哪项技能（sounds 字母音、blending 合音、segmenting 拆音、spelling 拼词），单元小测的新词再标 `unseen`。
- 一课完成后 `practiceRecord`（`src/utils/practice.ts`）按技能统计这课的题数、独立一次做对（没错也没用提示）的题数和提示次数，连同日期存进 `profile.practice`（最多保留 400 条）；跟我练的关不算。
- `unitMastery` 汇总一个单元：看每项技能最近两个练习日的独立正确率；在不同的两天里练过、最近两天合计至少 6 题、独立正确率和最后一天的正确率都在 80% 以上才算「已掌握」。没掌握、最后一次不是今天练的，或者已掌握但超过 7 天没练的，拼读地图上提示「建议今天复习」，链接到主题配置里 `review` 指定的那一课。单元小测显示最近一次新词的独立正确率。

### 加一个单元的步骤

1. 在共享数据里加这个单元的音、例词（优先复用其他主题已有的图）、可拼读词和认词的句子、单元小测的新词、认读词、故事。
2. 画缺的图（`phonicsObjects.tsx`），本音动画、认词动画和故事动画（`phonicsScenes.tsx`），注册到 `STORY_SCENES`，运行图片生成脚本。
3. 在音频脚本里加承载词、检查范围和新文件，运行脚本并核对检查输出。
4. 写 `src/data/lessons/phonicsN.ts`（每课按第 5 节的循环排，每关标 `skill`），在 `src/data/lessons.ts`、`ThemeType`、`PHONICS_THEMES`（填 `review`；拼读地图上这个单元就从「即将推出」变成可进入）、语言包（`theme.phonicsN`）和贴纸里注册。
5. 用浏览器把每课玩一遍：没有 404、音频都能播放、星级随错误次数和提示变化、练习记录写进去了。

## 9. 给家长的建议

- 每天一课，5-10 分钟，宁可短而天天做；一课没拿到 2 星就第二天再玩一次。
- 星星是鼓励，掌握情况看拼读地图上的学习记录：哪项技能还在「练习中」，就按「建议今天复习」再玩那一课；单元小测和故事课隔开一天做，才看得出是不是真记住了。
- 「自己试」时让孩子先自己读出声，读不出来再点「听一听」，用了提示也没关系，记录里会单独记下。
- 生活里玩「I spy」：I spy something that starts with /s/……（说字母音，不说字母名）。
- 读绘本时指着学过的词让孩子拼一拼（sit、pin、pan），读不出来就用「机器人说话」帮他：p - i - n。
- 发音以应用里的音频为准，家长读的时候注意不要在辅音后面加「呃」。
