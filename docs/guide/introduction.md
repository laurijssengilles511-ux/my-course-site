# 介绍

## 什么是 VitePress？

VitePress 是一个以 [Vite](https://vitejs.dev/) 和 [Vue](https://vuejs.org/) 为基础的**静态站点生成器**，专为构建快速、以内容为中心的网站而设计。

## 主要特性

- **极速开发体验** — 得益于 Vite 的即时服务器启动和闪电般的热更新
- **Markdown 扩展** — 内置强大的 Markdown 特性，支持在文档中使用 Vue 组件
- **默认主题** — 开箱即用的美观主题，专为技术文档优化
- **可定制** — 支持自定义主题，可根据需要完全掌控样式和布局

## 目录结构

```
vitepress-site/
├── docs/
│   ├── .vitepress/
│   │   └── config.mts      # VitePress 配置
│   ├── guide/
│   │   ├── index.md        # 快速开始
│   │   └── introduction.md # 介绍（本页）
│   └── index.md            # 文档首页
└── package.json
```
