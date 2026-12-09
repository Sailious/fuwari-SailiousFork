---
title: Suwayomi+Komga+可达阅读器，在IOS上优雅看漫画
published: 2026-03-02
description: 通过两个开源项目和一个IOS上的买断制应用，合并起来使用实现免费资源和自己的漫画服务器
image: https://img.sailwertech.top/EC73FDBD27EAA3FB6EC00A12F9A09298.png
tags:
  - 漫画
  - docker
  - NAS应用
draft: false
---
# 前言

自己为了存放在互联网上收集的视频漫画小说等资源故而组建了一台小型NAS，漫画放进去后如何寻找新资源并优雅观看成了我的新问题，经过几天的学习实践后写了这篇博文。

# 资源下载部分

在这里感谢给我吧友网友b友等赛博菩萨分享的各种整理好的压缩包，这些资源是我小白的启蒙。但是我们也不能光等着别人喂到嘴里吧，所以搜索之后有了一下几个方式

## 1.[Kmoe](https://koz.moe/)下载
>以前叫 Vol 现在叫 KMoe，是由香港漫画爱好者维护的一个优秀漫画推送网站，提供丰富多样的漫画资源，包括经典、热门、小众以及不可描述的日漫作品。该网站不仅资源丰富，还具有特别的功能 – 可以将漫画直接推送到 Kindle 设备上，方便用户随时随地进行阅读，漫画党强推。虽然网站有 VIP 系统，但即使不充值，用户每天也有一定的免费下载额度，且随着用户等级的提升，下载额度也会相应增加。网站支持 mobi 和 epub 格式的高清漫画下载，并且为少数几个支持 Kindle 内置浏览器访问和下载的漫画网站之一，因此深受漫画爱好者的欢迎。
![697](https://img.sailwertech.top/koz.moe.jpeg)
## 2.[Suwayomi](https://github.com/Suwayomi/Suwayomi-Server) 寻找资源并下载进[Komga](https://komga.org/)资源库

::github{repo="Suwayomi/Suwayomi-Server"}

Suwayomi 是免费开源的跨平台漫画阅读服务器项目，兼容其图源扩展，可部署在 **Windows**、**macOS**、**Linux**、**NAS** 等设备上。

1. 部署Suwayomi（docker-compose）
```yaml
version: '3.8'

services:
  suwayomi:
    image: ghcr.io/suwayomi/suwayomi-server:preview # 镜像源
    container_name: suwayomi-server
    # user: 1000:1000 # 可选：指定运行用户（避免权限问题），1000为普通用户UID/GID
    environment:
      - TZ=Asia/Shanghai
      # 启用Flaresolverr反反爬服务（需下方flaresolverr容器配合）
      - FLARESOLVERR_ENABLED=true
      - FLARESOLVERR_URL=http://flaresolverr:8191 # 连接flaresolverr的地址（容器名+端口）
    volumes:
      # 数据卷映射：将本地./data目录挂载到容器内数据目录（持久化漫画/配置）
      - 把这几个汉字换成你的想要放数据的目录:/home/suwayomi/.local/share/Tachidesk
      - 把这几个汉字换成你komga存放数据的目录:/home/suwayomi/.local/share/Tachidesk/downloads/mangas/Bilimanga.net (ZH)
    ports:
      - "4567:4567" # 端口映射：本地4567端口 → 容器4567端口（访问地址：http://本机IP:4567）
    restart: on-failure:3 # 重启策略：失败时重启，最多重启3次
    networks:
      - suwayomi-network # 加入自定义网络，避免端口冲突
    healthcheck: # 健康检查（可选）
      test: ["CMD", "curl", "-f", "http://localhost:4567/"]
      interval: 30s
      timeout: 10s
      retries: 3

  # Flaresolverr 反反爬服务（解决部分漫画源的访问限制）
  flaresolverr:
    image: ghcr.io/thephaseless/byparr:latest # flaresolverr优化版镜像
    container_name: suwayomi-flaresolverr # 容器名称
    init: true # 使用init进程管理，避免僵尸进程
    environment:
      - TZ=Asia/Shanghai # 时区同步为上海
    restart: unless-stopped # 重启策略：除非手动停止，否则一直运行
    networks:
      - suwayomi-network # 加入同网络，与suwayomi互通

# 自定义网络（隔离性更好）
networks:
  suwayomi-network:
    driver: bridge
```
2. 部署完成后在浏览器打开你的  `http://NAS的IP:4567` ，依次在左侧栏点击Settings![](asset/Suwayomi+Komga+可达阅读器，在IOS上优雅看漫画--0.png)
3. Appearance![](asset/Suwayomi+Komga+可达阅读器，在IOS上优雅看漫画--1.png)
4. Language并选择中文(HANS)切换为简体中文 ![](asset/Suwayomi+Komga+可达阅读器，在IOS上优雅看漫画--2.png)
5. 接下来我们点击左上角的返回，并点开浏览![](asset/Suwayomi+Komga+可达阅读器，在IOS上优雅看漫画--3.png)
6. 拓展库![](asset/Suwayomi+Komga+可达阅读器，在IOS上优雅看漫画--4.png)
7. 依次输入并确定以下地址
   综合(部分插件重复)：`https://raw.githubusercontent.com/keiyoushi/extensions/repo/index.min.json`
   `https://raw.githubusercontent.com/ThePBone/tachiyomi-extensions-revived/repo/index.min.json`
   拷贝漫画：`https://raw.githubusercontent.com/LittleSurvival/copymanga-copy20/main/index.min.json`
   
   此时，我们已经可以看见插件库里有许多插件，选择并下载你喜欢的插件
   ![](asset/Suwayomi+Komga+可达阅读器，在IOS上优雅看漫画--8.png)
8. 进行下载漫画
   以博主视角为例
   ![](asset/Suwayomi+Komga+可达阅读器，在IOS上优雅看漫画-.png)
   下载完成之后我们打开Komga并对库进行扫描
   ![](asset/Suwayomi+Komga+可达阅读器，在IOS上优雅看漫画--9.png)
   我们可以看到Komga库里已经出现了


现在问题来了，为什么不用可达阅读器自带的Suwaymi预设呢，很奇怪

   

