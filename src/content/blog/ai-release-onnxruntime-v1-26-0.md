---
title: "Measuring cold starts for ORT-format models"
description: "The May 8 ONNX Runtime 1.26.0 notes link an optional memory-mapped loading change for ORT-format models. File opening, session creation and first inference can easily collapse into one deployment metric."
pubDate: 2026-05-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-08", "source": "https://github.com/microsoft/onnxruntime/releases/tag/v1.26.0", "publisher": "onnxruntime"}
tags: ["AI News", "onnxruntime"]
featured: false
draft: false
summaryZh: "5 月 8 日的 ONNX Runtime 1.26.0 发布记录指向一个可选的 ORT 格式模型内存映射加载改动。部署上最容易混在一起的是文件打开、会话创建和首次推理。"
---

Archive date 2026-05-09. First published on 2026-12-12.

## What changed in this release
The May 8 ONNX Runtime 1.26.0 notes link an optional memory-mapped loading change for ORT-format models. File opening, session creation and first inference can easily collapse into one deployment metric.

## A check for your own project
Keep one .ort file and mark process start, session readiness and first output separately. Repeat with fresh processes, then record a warm-cache series. Include model size, execution provider and filesystem.

This is a proposed acceptance exercise. Record the result on the model, dependencies and device you deploy.

## Sources and further reading
- [2026-05-08 · onnxruntime v1.26.0](https://github.com/microsoft/onnxruntime/releases/tag/v1.26.0)
- [Designing a controlled comparison for GraLoRA](/blog/ai-release-peft-v0-19-0/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
A fresh process clears process-local state while the OS may retain file pages. I would keep fresh-process and cold-file-cache conditions in separate columns.

## A question to consider
If the first inference improves while session creation slows, which metric reflects the user's wait?
