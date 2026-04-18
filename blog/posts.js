// Sample blog posts. Content is written in a minimal Markdown-like format.
// In a real project these could be loaded from a backend or Markdown files.
window.POSTS = [
  {
    slug: "hello-world",
    title: "你好，世界：我的第一篇博客",
    date: "2026-04-18",
    tags: ["随笔", "开始"],
    excerpt: "开通博客的初衷，以及我希望在这里记录些什么。",
    content: `# 你好，世界

这是我的**第一篇博客文章**，也是这个博客的开端 🎉。

## 为什么要写博客？

- 记录学习与思考，形成自己的知识体系
- 倒逼输入：只有深入理解才能清晰输出
- 认识同频的朋友

> "The best way to learn is to teach." — Richard Feynman

## 我会写些什么？

1. **技术笔记**：前端、后端、工具链
2. **读书感想**：技术书 & 非技术书
3. **生活碎片**：旅行、摄影、随想

希望这里能成为一个持续更新的小花园 🌱。`
  },
  {
    slug: "javascript-tips",
    title: "10 个你可能不知道的 JavaScript 小技巧",
    date: "2026-04-10",
    tags: ["JavaScript", "前端", "技巧"],
    excerpt: "整理了一些工作中常用但容易被忽略的 JS 小技巧,让你的代码更简洁优雅。",
    content: `# 10 个 JavaScript 小技巧

分享一些我在日常开发中常用的技巧。

## 1. 使用可选链简化判断

\`\`\`javascript
const name = user?.profile?.name ?? '匿名用户';
\`\`\`

## 2. 数组去重的最优雅方式

\`\`\`javascript
const unique = [...new Set(arr)];
\`\`\`

## 3. 动态属性名

\`\`\`javascript
const key = 'dynamic';
const obj = { [key]: 'value' };
\`\`\`

## 4. 解构重命名

\`\`\`javascript
const { name: userName, age: userAge } = user;
\`\`\`

## 5. 使用 Object.fromEntries

\`\`\`javascript
const obj = Object.fromEntries([['a', 1], ['b', 2]]);
\`\`\`

更多技巧持续更新中……`
  },
  {
    slug: "css-modern-layout",
    title: "现代 CSS 布局：Grid 与 Flex 如何选择",
    date: "2026-03-28",
    tags: ["CSS", "前端", "布局"],
    excerpt: "Grid 和 Flex 各有适用场景,掌握二者的差异能让你的布局工作事半功倍。",
    content: `# 现代 CSS 布局

## Flex：一维布局之王

Flex 适合**一维布局**,即一行或一列内元素的排列。

典型场景:
- 导航栏
- 按钮组
- 居中对齐

## Grid:二维布局利器

Grid 擅长处理**二维结构**,即同时需要在行和列上进行控制的布局。

典型场景:
- 页面整体布局
- 卡片网格
- 复杂的仪表盘

## 组合使用

在实际项目中,二者经常组合使用:
- 外层用 Grid 做页面结构
- 内部用 Flex 做细节对齐

> 记住:**不要在 Flex 和 Grid 之间二选一,而是选择最合适的工具。**`
  },
  {
    slug: "git-workflow",
    title: "团队协作中的 Git 工作流实践",
    date: "2026-03-15",
    tags: ["Git", "工程实践"],
    excerpt: "总结了几种常见的 Git 工作流模型,以及在实际项目中的落地经验。",
    content: `# Git 工作流实践

## 常见工作流

### 1. Git Flow

经典模型,分支清晰但略显繁琐,适合有明确版本发布周期的项目。

- \`master\`:生产分支
- \`develop\`:开发主分支
- \`feature/*\`:功能分支
- \`release/*\`:预发布分支
- \`hotfix/*\`:紧急修复

### 2. GitHub Flow

简化版,适合持续部署的项目。

- \`main\`:主分支,随时可发布
- 功能分支 -> PR -> 合并

### 3. Trunk Based

所有人直接基于主干开发,配合 Feature Flag 控制发布。

## 我的建议

- 小团队/产品型:GitHub Flow
- 大团队/传统发布:Git Flow
- 成熟基础设施:Trunk Based

关键是**保持一致**,而不是追求完美。`
  },
  {
    slug: "reading-deep-work",
    title: "读《深度工作》：在分心时代保持专注",
    date: "2026-02-20",
    tags: ["读书", "生活"],
    excerpt: "Cal Newport 的这本书给了我很多启发,尤其是关于如何对抗信息碎片化。",
    content: `# 《深度工作》读书笔记

> 深度工作:在无干扰的状态下专注进行职业活动,使个人的认知能力达到极限。

## 核心观点

1. **深度工作稀缺但有价值**——在这个时代,能长时间专注是一种竞争力
2. **浅层工作容易但廉价**——回邮件、刷消息不会带来真正的成长
3. **专注是可以训练的肌肉**——需要有意识的练习

## 我的实践

- 上午 9:00-11:30 作为深度时间段,手机放抽屉
- 每周做一次"数字戒断":周六不使用社交软件
- 建立"启动仪式":泡茶 → 打开笔记 → 进入状态

## 收获

两个月下来,我能明显感觉:
- 专注时间变长了
- 完成感变强了
- 焦虑感变少了

推荐给每个被消息轰炸困扰的人 ❤️`
  },
  {
    slug: "travel-kyoto",
    title: "京都三日游：在千年古都放空",
    date: "2026-01-12",
    tags: ["旅行", "生活"],
    excerpt: "一次说走就走的京都之行,记录下印象最深的几个瞬间。",
    content: `# 京都三日游

## Day 1 · 东山

- 清水寺的黄昏
- 花见小路的石板
- 祇园的小巷

## Day 2 · 岚山

- 竹林小径的风声
- 渡月桥边的红叶
- 天龙寺的枯山水

## Day 3 · 伏见 & 金阁寺

- 伏见稻荷的千本鸟居
- 金阁寺的金箔反射

## 感想

京都是一个**适合慢下来**的城市。不必赶景点,不必打卡,
找一家喫茶店坐一下午,看行人来往,已是极致享受。

> 旅行的意义,或许就是暂时忘记自己是谁。`
  }
];
