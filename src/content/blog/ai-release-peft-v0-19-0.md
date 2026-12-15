---
title: "Designing a controlled comparison for GraLoRA"
description: "GraLoRA works in smaller blocks. Keep the experiment in one piece with a fair comparison in PEFT 0.19.0."
pubDate: 2026-04-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-14", "source": "https://github.com/huggingface/peft/releases/tag/v0.19.0", "publisher": "peft"}
tags: ["AI News", "peft"]
featured: false
draft: false
summaryZh: "把权重切小块，实验条件可别跟着碎一地。给 PEFT 0.19.0 的 GraLoRA 找个公平的对照组。"
---

Archive date 2026-04-15. First published on 2026-12-12.

## What changed in this release
PEFT 0.19.0 introduced GraLoRA on April 14. It applies low-rank adaptation to smaller blocks of a base weight. The same rank can therefore imply different trainable-parameter budgets.

## A check for your own project
Fix the base model, sample order and training-token budget. Record target matrix shapes, block layout and total trainable parameters before running a parameter-matched comparison. Save peak memory and training tokens per second.

This is a proposed acceptance exercise. Record the result on the model, dependencies and device you deploy.

## Sources and further reading
- [2026-04-14 · peft v0.19.0](https://github.com/huggingface/peft/releases/tag/v0.19.0)
- [Checking integer division when reviewing ONNX opset 26](/blog/ai-release-onnx-v1-21-0/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
A single validation score does not identify where extra capacity came from. I would inspect the trainable matrices before allocating a larger rank.

## A question to consider
If only one budget could be fixed, would you choose trainable parameters, training time or total tokens?
