# Next.js 学习笔记文档网站

📚 一个基于 Next.js 16 和 Nextra 4 构建的学习笔记文档网站。

## ✨ 特性

- ✅ **自动更新**：添加 Markdown 文件即可自动生成文档
- ✅ **现代技术栈**：Next.js 16 + Nextra 4 + TypeScript + Tailwind CSS
- ✅ **优雅设计**：参考 Next.js 官网的设计风格
- ✅ **全文搜索**：快速查找文档内容
- ✅ **暗黑模式**：支持明暗主题切换
- ✅ **响应式设计**：完美支持移动端和桌面端

## 🚀 快速开始

### 前置要求

- Node.js >= 18.0.0
- pnpm（推荐）或 npm

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
pnpm build
```

## 📝 添加文档

### 1. 创建 Markdown 文件

在 `pages` 目录下创建 `.mdx` 文件：

```bash
# 创建新的文档页面
touch pages/basics/new-topic.mdx
```

### 2. 编写内容

```mdx
---
title: 新主题
---

# 新主题

这是你的文档内容...
```

### 3. 更新导航

编辑对应目录的 `_meta.json` 文件：

```json
{
  "index": "概述",
  "routing": "路由系统",
  "new-topic": "新主题"
}
```

保存后，文档会自动更新！

## 📂 项目结构

```
nextra-docs-site/
├── app/                    # Next.js App Router
│   ├── globals.css        # 全局样式
│   └── layout.tsx         # 根布局
├── pages/                 # 文档页面（Markdown）
│   ├── getting-started/   # 入门指南
│   ├── basics/           # 基础知识
│   ├── advanced/         # 进阶内容
│   ├── _meta.json        # 导航配置
│   └── index.mdx         # 首页
├── public/               # 静态资源
├── next.config.ts        # Next.js 配置
├── theme.config.tsx      # Nextra 主题配置
├── tailwind.config.ts    # Tailwind 配置
└── package.json
```

## 🎨 自定义主题

编辑 `theme.config.tsx` 来自定义网站配置：

```tsx
const config: DocsThemeConfig = {
  logo: <span>你的网站名称</span>,
  project: {
    link: 'https://github.com/yourusername/repo',
  },
  // ... 更多配置
}
```

## 🌐 部署到 Vercel

### 方法 1: 通过 Vercel CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel
```

### 方法 2: 通过 Vercel 网站

1. 将代码推送到 GitHub
2. 访问 [vercel.com](https://vercel.com)
3. 导入你的 GitHub 仓库
4. Vercel 会自动检测配置并部署

每次推送代码到 GitHub，Vercel 都会自动重新部署！

## 📖 技术栈

- [Next.js 16](https://nextjs.org/) - React 框架
- [Nextra 4](https://nextra.site/) - 文档站点生成器
- [TypeScript](https://www.typescriptlang.org/) - 类型安全
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [React 19](https://react.dev/) - UI 库

## 📚 学习资源

- [Next.js 官方文档](https://nextjs.org/docs)
- [Nextra 文档](https://nextra.site/)
- [React 文档](https://react.dev/)

## 📄 License

MIT

---

开始记录你的学习之旅吧！🎉
