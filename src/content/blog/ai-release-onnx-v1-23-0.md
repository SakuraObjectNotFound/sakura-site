---
title: "Checking ONNX IR and operator-set compatibility separately"
description: "ONNX 1.23.0 advanced the IR from 13 to 14 on September 18 and added SwiGLU. The model container and its operator semantics have separate version numbers."
pubDate: 2026-09-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://github.com/onnx/onnx/releases/tag/v1.23.0", "publisher": "onnx"}
tags: ["AI News", "onnx"]
featured: false
draft: false
summaryZh: "9 月 18 日的 ONNX 1.23.0 将 IR 从 13 提升到 14，并记录了 SwiGLU 算子。容器格式和算子语义各有版本，部署记录需要两项。"
---

Archive date 2026-09-19. First published on 2026-12-12.

## What changed in this release
ONNX 1.23.0 advanced the IR from 13 to 14 on September 18 and added SwiGLU. The model container and its operator semantics have separate version numbers.

## A check for your own project
Read ir_version from the exported artifact, then list every domain and version in opset_import. Record parse, session creation and fixed-input execution as separate steps in a compatibility table. Preserve the first error.

This is a proposed acceptance exercise. Record the result on the model, dependencies and device you deploy.

## Sources and further reading
- [2026-09-18 · onnx v1.23.0](https://github.com/onnx/onnx/releases/tag/v1.23.0)
- [Checking a browser inference migration from WebGL](/blog/ai-release-onnxruntime-v1-29-0/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
Changing a version number does not convert a graph. Identifying the failing layer points to the exporter or the runtime as the next place to inspect.

## A question to consider
When a model imports a custom domain, how should the table identify the component that implements it?
