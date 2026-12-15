---
title: "supervision 0.29.0 · ConfusionMatrix.evaluate_detection_batch adds the named parameter metric_target"
description: "Start this round of spot the difference inside the parentheses. Compare ConfusionMatrix.evaluate_detection_batch in supervision 0.28.0 and 0.29.0. The newer signature names metric_target explicitly."
pubDate: 2026-06-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-15", "source": "https://pypi.org/project/supervision/0.29.0/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "这次找不同，从括号里开始。从 supervision 0.28.0 升到 0.29.0，metric_target 出现在 ConfusionMatrix.evaluate_detection_batch 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.28.0 with 0.29.0

Compare the signature of `supervision.metrics.detection.ConfusionMatrix.evaluate_detection_batch` in 0.28.0 and 0.29.0. Start with the arguments your application passes by name.

- New named parameters · `metric_target`

## Inspect both wheels

The comparison uses `supervision-0.28.0-py3-none-any.whl` and `supervision-0.29.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "supervision-0.28.0-py3-none-any.whl" "supervision.metrics.detection.ConfusionMatrix.evaluate_detection_batch"
python inspect_ai_wheel.py "supervision-0.29.0-py3-none-any.whl" "supervision.metrics.detection.ConfusionMatrix.evaluate_detection_batch"
```

[PyPI · 0.28.0 · 2026-04-30](https://pypi.org/project/supervision/0.28.0/#files) · [PyPI · 0.29.0 · 2026-06-15](https://pypi.org/project/supervision/0.29.0/#files)

## A regression check for your project

Take a working 0.28.0 call to `evaluate_detection_batch` and repeat it on 0.29.0 with the same arguments. Then pass `metric_target` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.29.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

`supervision.metrics.detection.ConfusionMatrix.evaluate_detection_batch` gained `metric_target` with a default in 0.29.0. I would first replay the call used in 0.28.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `evaluate_detection_batch` use when you omit `metric_target` in 0.29.0? Which observable result would you compare with 0.28.0?
