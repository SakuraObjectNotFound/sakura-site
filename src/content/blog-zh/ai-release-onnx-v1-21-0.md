---
title: "ONNX Opset 26 中怎样检查整数除法"
description: "3 月 27 日的 ONNX 1.21.0 将算子集提到 26，发布记录还列出了整数 Div 的向零截断修订。只测正数的导出检查会看不出向下取整和向零截断的区别。"
pubDate: 2026-03-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-27", "source": "https://github.com/onnx/onnx/releases/tag/v1.21.0", "publisher": "onnx"}
tags: ["AI News", "onnx"]
featured: false
draft: false
---

资料归档日为 2026-03-28，本文首次发布于 2026-12-12。

## 这次发布改了什么
3 月 27 日的 ONNX 1.21.0 将算子集提到 26，发布记录还列出了整数 Div 的向零截断修订。只测正数的导出检查会看不出向下取整和向零截断的区别。

## 在自己的项目里怎样验证
设计一个整型向量，元素依次为 -7、7、-7、7，除数依次为 3、-3、-3、3。向零截断的目标向量是 [-2,-2,2,2]。记录张量类型、模型声明的 opset 和实际执行器版本。

这是为本篇设计的升级验收练习。结果需以你使用的模型、依赖和设备为准。

## 资料与延伸阅读
- [2026-03-27 · onnx v1.21.0](https://github.com/onnx/onnx/releases/tag/v1.21.0)
- [用产品编号检验 Elasticsearch 混合检索](/zh/blog/ai-release-langchain4j-1-11-0/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
这四项可以直接揭示符号组合的影响。改用浮点除法再转回整数会绕过本来要验证的整型内核。

## 思考
生产图里的哪个计数、偏移或索引可能出现负数？
