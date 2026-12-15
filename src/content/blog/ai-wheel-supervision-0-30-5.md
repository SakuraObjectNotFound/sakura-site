---
title: "supervision 0.30.5 · internal.metadata_values_equal appears in the wheel"
description: "A new face. Read its introduction in the source. supervision 0.30.5 defines internal.metadata_values_equal. The same path in 0.30.4 has no matching definition."
pubDate: 2026-09-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-22", "source": "https://pypi.org/project/supervision/0.30.5/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "多了一位新面孔，先看看它在源码里怎么自我介绍。supervision 0.30.4 → 0.30.5，新版源码里找到了 internal.metadata_values_equal，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 0.30.4 with 0.30.5

The inspected source contains a definition for `supervision.detection.utils.internal.metadata_values_equal` in 0.30.5. The corresponding path in the other wheel has no matching definition.

Named parameters: `value_a`, `value_b`

Parameters with no declared default include `value_a`, `value_b`.

## Inspect both wheels

The comparison uses `supervision-0.30.4-py3-none-any.whl` and `supervision-0.30.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "supervision-0.30.4-py3-none-any.whl" "supervision.detection.utils.internal.metadata_values_equal"
python inspect_ai_wheel.py "supervision-0.30.5-py3-none-any.whl" "supervision.detection.utils.internal.metadata_values_equal"
```

[PyPI · 0.30.4 · 2026-09-17](https://pypi.org/project/supervision/0.30.4/#files) · [PyPI · 0.30.5 · 2026-09-22](https://pypi.org/project/supervision/0.30.5/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `metadata_values_equal`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

The 0.30.5 source contains a synchronous definition for `supervision.detection.utils.internal.metadata_values_equal`. The scan found none at that path in 0.30.4. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.30.4 and 0.30.5, where should it check whether `metadata_values_equal` is available?
