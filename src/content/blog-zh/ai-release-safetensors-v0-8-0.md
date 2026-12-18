---
title: "升级 Safetensors 后先核对写入元数据"
description: "张量出门要换证件了。Safetensors 0.8.0 改用 TensorSpec 描述元数据，顺带看看写入时 GIL 什么时候松手。"
pubDate: 2026-06-10
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
ai: {"kind": "news", "eventDate": "2026-06-09", "source": "https://github.com/safetensors/safetensors/releases/tag/v0.8.0", "publisher": "safetensors"}
tags: ["AI News", "safetensors"]
featured: false
draft: false
---

6 月 9 日的 Safetensors 0.8.0 改动了底层 serialize 和 serialize_file 的输入，张量说明改用 TensorSpec；发布说明还记录了写入期间释放 GIL。

## 相同张量，不同实验号

先区分调用点使用的是底层函数还是框架封装。用一个二维张量和一个零长度张量做写入、重开、逐项核对，记录键、dtype、形状和内容。通过后才给不同文件添加并行写入实验。

让两个文件包含相同张量，元数据分别记录实验 A 和 B。读取后分别断言张量相等、实验编号不同。

## 资料与延伸阅读
- [2026-06-09 · safetensors v0.8.0](https://github.com/safetensors/safetensors/releases/tag/v0.8.0)
- [为 ORT 格式模型设计一次冷启动测量](/zh/blog/ai-release-onnxruntime-v1-26-0/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
释放 GIL 给并行工作留下空间，磁盘带宽仍可能是瓶颈。一次正确回读比一次漂亮的写文件耗时更有信息。

## 思考
哪些元数据一旦丢失，会让文件仍可打开却无法恢复原张量？
