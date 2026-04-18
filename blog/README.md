# 个人博客 Demo

一个极简、零依赖的静态个人博客演示,使用原生 HTML / CSS / JavaScript 构建。

## ✨ 特性

- 📝 文章列表、归档、标签、详情、关于等页面
- 🔍 实时搜索(标题 / 标签 / 内容)
- 🏷️ 标签云 & 按标签筛选
- 🌓 深色 / 浅色主题一键切换(自动跟随系统偏好)
- 📱 响应式设计,移动端友好
- ⚡️ 纯前端 SPA,Hash 路由,无需构建
- ✏️ 内置简易 Markdown 渲染器(标题、列表、代码块、引用、粗体、链接等)

## 📁 目录结构

```
blog/
├── index.html    # HTML 结构与模板
├── styles.css    # 样式与主题变量
├── app.js        # 路由、渲染、Markdown 解析
├── posts.js      # 文章数据(可替换为后端接口)
└── README.md
```

## 🚀 快速开始

### 方式一:直接打开

双击 `blog/index.html` 即可在浏览器中查看。

### 方式二:本地静态服务器(推荐)

```bash
# 使用 Python
cd blog
python3 -m http.server 8000

# 或使用 Node
npx serve blog
```

然后访问 <http://localhost:8000>。

## 📝 添加文章

编辑 `posts.js`,向 `window.POSTS` 数组中追加一项即可:

```javascript
{
  slug: "my-new-post",              // URL 标识,需唯一
  title: "我的新文章",
  date: "2026-04-18",               // YYYY-MM-DD
  tags: ["随笔", "日记"],
  excerpt: "文章摘要,用于列表页展示",
  content: `# 标题

这里是正文,支持 Markdown 语法 ✨。`
}
```

## 🎨 自定义

- 品牌 / 导航:编辑 `index.html` 顶部 `<header>` 部分
- 主题颜色:修改 `styles.css` 顶部的 CSS 变量(`--accent` 等)
- "关于我"页面:编辑 `index.html` 中 `<template id="tpl-about">` 模板

## 📦 零依赖

本项目不依赖任何外部库或构建工具,可以直接部署到任何静态托管服务(GitHub Pages / Vercel / Netlify / Cloudflare Pages 等)。
