# mjqin 的博客

博客使用 Jekyll 和 CODE / NOTES 模板，发布于 [GitHub Pages](https://mjqin.github.io/)。原博客模板修改自[飘过的小牛](http://github.thinkingbar.com)的博客。

## 本地预览

安装 Ruby 后，在仓库根目录运行：

```shell
gem install jekyll jekyll-paginate kramdown-parser-gfm
jekyll serve
```

打开命令输出中的本地地址。`jekyll-paginate` 已在 `_config.yml` 中配置。

## 写文章

在 `_posts` 中创建 `YYYY-MM-DD-文章名.md`，并填写文章的 front matter：

```yaml
---
layout: post
title: 文章标题
categories: [技术]
tags: [Jekyll, 随笔]
---
```

首页自动列出文章、分类和标签。默认按原有设置分页；搜索会在全部文章的标题、分类、标签和摘要中匹配，分类筛选也覆盖全部文章，清除筛选后恢复当前页。站点信息可在 `_config.yml` 中修改，样式和交互分别位于 `assets/style.css` 和 `assets/app.js`。

原有评论和留言页面仍使用多说配置；多说服务已停止，迁移模板不会恢复历史评论。
