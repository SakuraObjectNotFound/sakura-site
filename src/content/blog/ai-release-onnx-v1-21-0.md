---
title: "Checking integer division when reviewing ONNX opset 26"
description: "ONNX 1.21.0 raised the operator set to 26 on March 27. Its release records a correction to integer Div that uses truncation. Positive operands alone cannot distinguish truncation from flooring."
pubDate: 2026-03-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-27", "source": "https://github.com/onnx/onnx/releases/tag/v1.21.0", "publisher": "onnx"}
tags: ["AI News", "onnx"]
featured: false
draft: false
summaryZh: "3 月 27 日的 ONNX 1.21.0 将算子集提到 26，发布记录还列出了整数 Div 的向零截断修订。只测正数的导出检查会看不出向下取整和向零截断的区别。"
---

Archive date 2026-03-28. First published on 2026-12-12.

## What changed in this release
ONNX 1.21.0 raised the operator set to 26 on March 27. Its release records a correction to integer Div that uses truncation. Positive operands alone cannot distinguish truncation from flooring.

## A check for your own project
Use integer numerators [-7, 7, -7, 7] and denominators [3, -3, -3, 3]. Truncation towards zero gives [-2, -2, 2, 2]. Record the tensor type, declared opset and runtime version.

This is a proposed acceptance exercise. Record the result on the model, dependencies and device you deploy.

## Sources and further reading
- [2026-03-27 · onnx v1.21.0](https://github.com/onnx/onnx/releases/tag/v1.21.0)
- [Testing hybrid retrieval with a product identifier](/blog/ai-release-langchain4j-1-11-0/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
The four cases isolate sign handling. A floating-point division followed by a cast would exercise a different kernel.

## A question to consider
Which production count, offset or index can actually become negative?
