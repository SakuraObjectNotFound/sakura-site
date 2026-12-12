---
title: "Checking which columns change during PaCA fine-tuning"
description: "PEFT 0.22.0 added PaCA on November 19. It adapts selected input columns of pretrained weights. Update locations and memory measurements answer different experimental questions."
pubDate: 2026-11-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-19", "source": "https://github.com/huggingface/peft/releases/tag/v0.22.0", "publisher": "peft"}
tags: ["AI News", "peft"]
featured: false
draft: false
summaryZh: "11 月 19 日的 PEFT 0.22.0 增加了 PaCA，可选择预训练权重的一部分输入列进行适配。做实验时，实际更新位置与内存测量是两条需要分别保留的证据。"
---

Archive date 2026-11-20. First published on 2026-12-12.

## What changed in this release
PEFT 0.22.0 added PaCA on November 19. It adapts selected input columns of pretrained weights. Update locations and memory measurements answer different experimental questions.

## A check for your own project
Fix the seed, target layer and column budget on a small model. Save the target matrix before and after one step, count changes by column, then measure peak memory at the same batch size and sequence length using identical inputs.

This is a proposed acceptance exercise. Record the result on the model, dependencies and device you deploy.

## Sources and further reading
- [2026-11-19 · peft v0.22.0](https://github.com/huggingface/peft/releases/tag/v0.22.0)
- [Attributing a prompt-cache hit to the right request](/blog/ai-release-langchain4j-1-22-0/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
Different selected columns complicate a one-run comparison. Saving both the seed and the actual indices makes a result easier to audit than a percentage alone.

## A question to consider
Across seeds, which columns recur and how stable is the evaluation result?
