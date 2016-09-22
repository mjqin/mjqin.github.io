---
layout: post
title: Ubuntu ftp 服务器搭建
categories: Ubuntu
tags: ftp server
---

经常遇到打印的问题，拿着U盘拷过来拷过去，甚感不便，所以建了FTP，以方便局域网内文件传输。

* 首先下载ftp服务器，vsftpd使用的比较流行，安装```sudo apt-get install vsftpd```
* 然后创建ftp用户访问的根目录，```sudo mkdir /home/ftp```，创建目录的同时有个很重要的一点就是要设置目录的权限，像我就直接所有权限吧- -，```sudo chmod 777 /home/ftp```
* 接着开始新建用户并设置密码，```sudo useradd -d /home/ftp -s /bin/bash uftp```，设置密码```sudo passwd uftp```
* 然后修改一下配置文件，```sudo vim /etc/vsftpd.conf```，修改项目```write_enable=YES```，然后在最后加上```userlist_deny=NO, userlist_enable=YES, userlist_file=/etc/allowed_users分别换行写```
* 然后编辑允许访问用户列表，```sudo vim /etc/allowed_users```，添加用户```uftp```
* 最后重启ftp即可，```sudo service vsftpd restart```

之后就可以愉快的访问了！