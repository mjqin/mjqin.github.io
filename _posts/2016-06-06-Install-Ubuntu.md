---
layout: post
title: Ubuntu14.04 常用软件安装
categories: ubuntu
tags: ubuntu
---
刚做完毕设，电脑突然黑屏，还好是做完了毕设，不然我真得哭死！不过还好之前作死买了个二手便宜电脑，本想搞搞Linux渗透，结果买了之后就没怎么用过，如今刚好Windows除了毛病，备用电脑排上了用场，虽然之前也装过几个其他的Linux系统，但是用来用去，还是Ubuntu最好，最主要的还是从安装软件时的依赖关系来看的。之前用的那些系统，安装一个新的软件时，不是依赖的版本太高就是版本太低，高低还不兼容，真是太烦了。现在用的这个Ubuntu 14.04，在安装目前所有的软件来看都没有任何问题，所以瞬间就觉得简直是太帅啦!也顺便记一下，说不定以后还得重装>_<。

Chrome良好的账户书签导入功能以及AlphaGo的神秘力量让我莫名的对其钟爱，所以第一个装的就是Chrome，之前的Ubuntu 12.04和Kali安装浏览器时都出现了各种各样的问题，可能是Chrome的版本的问题吧，但是不支持最新版本的Chrome是你们的问题吧！所以瞬间就升级了系统，升级时同样也遇到了一个问题，那就是在命令行里面使用upgrade时，升级完重启之后发现账户登陆不进去了！一直提示“Session Load Failure”，但是控制台还是可以登录，网上查了一下，大概是桌面系统缺少什么组件，解决方法是用命令行安装相应的组件，可是！关键是，命令行没网啊！于是又去搜索命令行连无线网的相关命令。。。最后干脆弃疗了，重装了，然后用系统右上角的更新直接更新，结果完美升级到14.04。

升级完之后，登录时一直提示，系统什么什么程序崩溃，不用管，直接跳过，进去之后关闭系统错误报告提示，不然以后每次登录那东西都会弹弹弹。

### 关闭错误提示
* sudo vim /etc/default/apport
* change enable=1 to enable=0

### 安装Chrome
* wget https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
* sudo dpkg -i google-chrome-stable_current_amd64.deb #这步会提示缺少包
* sudo apt-get -f install  #安装上一步缺少了的包
* sudo dpkg -i google-chrome-stable_current_amd64.deb 

### 安装搜狗拼音
* 先去官网下载安装包
* 然后打开终端，输入im-config，并选择fcitx，然后重启
* 打开终端，输入fcitx-config-gtk3
* 点下方的+号，搜索sogou，注意取消Only show current language,否则会看不到sogou。

