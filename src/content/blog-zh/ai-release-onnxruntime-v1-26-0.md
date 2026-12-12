---
title: "为 ORT 格式模型设计一次冷启动测量"
description: "5 月 8 日的 ONNX Runtime 1.26.0 发布记录指向一个可选的 ORT 格式模型内存映射加载改动。部署上最容易混在一起的是文件打开、会话创建和首次推理。"
pubDate: 2026-05-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-08", "source": "https://github.com/microsoft/onnxruntime/releases/tag/v1.26.0", "publisher": "onnxruntime"}
tags: ["AI News", "onnxruntime"]
featured: false
draft: false
---

资料归档日为 2026-05-09，本文首次发布于 2026-12-12。

## 这次发布改了什么
5 月 8 日的 ONNX Runtime 1.26.0 发布记录指向一个可选的 ORT 格式模型内存映射加载改动。部署上最容易混在一起的是文件打开、会话创建和首次推理。

## 在自己的项目里怎样验证
保留同一份 .ort 文件，分开记录进程开始、会话就绪和首个结果三个时间点。先在新进程重复，再记录热缓存实验；把模型大小、执行提供方和文件系统也写在表里。

这是为本篇设计的升级验收练习。结果需以你使用的模型、依赖和设备为准。

## 资料与延伸阅读
- [2026-05-08 · onnxruntime v1.26.0](https://github.com/microsoft/onnxruntime/releases/tag/v1.26.0)
- [GraLoRA 的分块适配该怎样做对照](/zh/blog/ai-release-peft-v0-19-0/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
换进程只能清掉进程内状态，操作系统可能仍缓存文件。我会把“新进程”和“冷文件缓存”写成两列。

## 思考
首个请求变快但会话创建变慢时，哪个指标最接近用户等待时间？
