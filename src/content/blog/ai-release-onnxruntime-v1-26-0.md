---
title: "Measuring cold starts for ORT-format models"
description: "You only get one first start per run. Time ORT model loading in ONNX Runtime 1.26.0 before the warm-up laps."
pubDate: 2026-05-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-08", "source": "https://github.com/microsoft/onnxruntime/releases/tag/v1.26.0", "publisher": "onnxruntime"}
tags: ["AI News", "onnxruntime"]
featured: false
draft: false
summaryZh: "第一次启动只有一次机会，别把热身成绩报上去。给 ONNX Runtime 1.26.0 的 ORT 格式设计冷启动计时。"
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
