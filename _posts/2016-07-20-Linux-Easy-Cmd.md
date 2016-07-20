---
layout: post
title: Linux常用命令收集
categories: Linux
tags: Linux
---

### 说明

这篇文章主要用来收集一些比较有用的Linux系统命令，会长期更新，如果有人看到的话，欢迎补充:)

---
* windows下编写txt等文件到Linux下中文乱码，是因为windows下编码默认问GBK，而Linux下是UTF-8，所以需要转换一下编码，要么在windows下保存未utf-8格式，要么在Linux下使用```iconv -f gbk -t utf-8 post1.txt -o p1.txt```转换。