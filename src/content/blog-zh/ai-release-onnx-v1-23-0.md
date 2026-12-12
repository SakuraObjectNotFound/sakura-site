---
title: "分开检查 ONNX 的 IR 版本与算子集"
description: "9 月 18 日的 ONNX 1.23.0 将 IR 从 13 提升到 14，并记录了 SwiGLU 算子。容器格式和算子语义各有版本，部署记录需要两项。"
pubDate: 2026-09-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://github.com/onnx/onnx/releases/tag/v1.23.0", "publisher": "onnx"}
tags: ["AI News", "onnx"]
featured: false
draft: false
---

资料归档日为 2026-09-19，本文首次发布于 2026-12-12。

## 这次发布改了什么
9 月 18 日的 ONNX 1.23.0 将 IR 从 13 提升到 14，并记录了 SwiGLU 算子。容器格式和算子语义各有版本，部署记录需要两项。

## 在自己的项目里怎样验证
用导出的模型读取 ir_version，再逐项列出 opset_import 里的域和版本。在一份兼容表里分别记录解析模型、创建会话、用固定输入运行的结果；保留首条失败消息。

这是为本篇设计的升级验收练习。结果需以你使用的模型、依赖和设备为准。

## 资料与延伸阅读
- [2026-09-18 · onnx v1.23.0](https://github.com/onnx/onnx/releases/tag/v1.23.0)
- [浏览器推理从 WebGL 迁移时怎样验收](/zh/blog/ai-release-onnxruntime-v1-29-0/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
降低一个整数并不能自动转换图。先知道失败落在哪一层，才知道应调整导出器还是更新执行器。

## 思考
同一模型包含自定义域时，兼容表还需要记录谁提供这个域的实现？
