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

---
* Linux制作U盘启动盘，分为两步。首先解除挂载的usb```umount /dev/sdb1```，后面sdb1可能是sdb2等，需要使用```df```命令查看具体的挂载路径。然后开始写入数据，```sudo dd if=镜像地址 of=/dev/sdb```，等命令结束，就制作完成了。

---
### Ubuntu安装Mongodb
* 导入软件包管理系统公钥，```sudo apt-key adv --keyserver hkp://keyserver.ubuntu.com:80 --recv EA312927```

* 添加源列表并更新，```echo "deb http://repo.mongodb.org/apt/ubuntu trusty/mongodb-org/3.2 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-3.2.list，sudo apt-get update```

* 安装mongodb，```sudo apt-get install -y mongodb-org```

* 使用python连接mongodb需要先安装pymongo库，```wget http://pypi.python.org/packages/source/p/pymongo/pymongo-1.11.tar.gz```

* 解压缩并安装，```tar zxvf pymongo-1.11.tar.gz， cd pymongo-1.11/，  sudo python setup.py install``` 