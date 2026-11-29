# mjqin 的博客

博客使用 Jekyll 和 CODE / NOTES 模板，发布于 [GitHub Pages](https://mjqin.github.io/)。页面模板通过 GitHub Copilot 生成。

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

## 评论

文章和留言页使用 [Giscus](https://giscus.app/zh-CN)，评论存储在 GitHub Discussions，访客需要登录 GitHub 并授权 Giscus 才能发表评论。评论按页面路径关联，修改文章链接后可能需要重新关联讨论。文章可在 front matter 中设置 `comments: false` 关闭评论。

仓库必须公开并开启 Discussions，还需在 GitHub 上[安装 Giscus 应用](https://github.com/apps/giscus)，授权访问本仓库。更换仓库或讨论分类时，在 Giscus 配置页获取对应 ID 并更新 `_config.yml` 中的 `giscus` 配置。

多说的历史评论不会自动迁移。
