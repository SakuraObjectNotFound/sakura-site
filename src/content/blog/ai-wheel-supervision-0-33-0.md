---
title: "supervision 0.33.0 · Detections.with_soft_nms adds the named parameter overlap_metric"
description: "Two wheels on the table. Who got the extra seat? Detections.with_soft_nms names overlap_metric explicitly in supervision 0.33.0. The 0.32.3 signature leaves it off the list."
pubDate: 2026-12-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-06", "source": "https://pypi.org/project/supervision/0.33.0/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "两份 wheel 摊在桌上，多出来的座位留给了谁？Detections.with_soft_nms 在 supervision 0.33.0 明列了 overlap_metric，0.32.3 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.32.3 with 0.33.0

Compare the signature of `supervision.detection.core.Detections.with_soft_nms` in 0.32.3 and 0.33.0. Start with the arguments your application passes by name.

- New named parameters · `overlap_metric`, `overlap_on`

## Inspect both wheels

The comparison uses `supervision-0.32.3-py3-none-any.whl` and `supervision-0.33.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "supervision-0.32.3-py3-none-any.whl" "supervision.detection.core.Detections.with_soft_nms"
python inspect_ai_wheel.py "supervision-0.33.0-py3-none-any.whl" "supervision.detection.core.Detections.with_soft_nms"
```

[PyPI · 0.32.3 · 2026-11-26](https://pypi.org/project/supervision/0.32.3/#files) · [PyPI · 0.33.0 · 2026-12-06](https://pypi.org/project/supervision/0.33.0/#files)

## A regression check for your project

Take a working 0.32.3 call to `with_soft_nms` and repeat it on 0.33.0 with the same arguments. Then pass `overlap_metric` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.33.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

`supervision.detection.core.Detections.with_soft_nms` gained `overlap_metric` with a default in 0.33.0. I would first replay the call used in 0.32.3, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `supervision.detection.core.Detections.with_soft_nms`? What test would tell you whether it still controls `overlap_metric` after the move from 0.32.3 to 0.33.0?
