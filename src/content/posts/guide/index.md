---
title: Fuwari 简单指南 (翻译)
published: 2026-03-01
description: Fuwari 简单指南的手动翻译
image: https://api.yppp.net/api.php
tags:
  - Fuwari
  - Blogging
  - Customization
category: 指南
draft: false
---
> 封面图片来源: [夜轻 Blog](https://blog.yeqing.net/acg-api/)

### **以下内容为源项目教程的翻译[Simple Guides for Fuwari - Fuwari](https://fuwari.vercel.app/posts/guide/)**

此博客模板由 [Astro](https://astro.build/) 构建. 对于本指南中没有提及的事情，您可以在 [Astro Docs](https://docs.astro.build/) 中找到答案

## 文章前置元数据配置

```yaml
---
title: 我的第一篇博客文章
published: 2023-09-09
description: 这是我的全新 Astro 博客的第一篇文章
image: 封面的图片链接或路径
tags: [技术, 随笔]
category: 前端开发
draft: false
---
```

| 属性            | 描述                                                                                                                         |
| ------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `title`       | 博文标题                                                                                                                       |
| `published`   | 发布日期                                                                                                                       |
| `description` | 博文的简短描述，将展示在博客索引页                                                                                                          |
| `image`       | 博文的封面图路径。 <br>1. 以 `http://` 或 `https://` 开头：使用网络图片 <br>2. 以 `/` 开头：指向 `public` 目录下的图片 <br>3. 无上述前缀：相对于当前 markdown 文件的相对路径 |
| `tags`        | 博文的标签                                                                                                                      |
| `category`    | 博文的分类                                                                                                                      |
| `draft`       | 布尔值(若该博文仍为草稿状态，则不会显示)                                                                                                      |

## 博文文件的存放位置

你的博文文件应存放于 `src/content/posts/` 目录下。你也可以创建子目录，以便更好地组织博文文件及相关资源文件。

```
src/content/posts/
├── post-1.md
└── post-2/
    ├── cover.png
    └── index.md
```

原文来自[Fuwari - Demo Site](https://fuwari.vercel.app/)
Github地址[saicaca/fuwari](https://github.com/saicaca/fuwari)
