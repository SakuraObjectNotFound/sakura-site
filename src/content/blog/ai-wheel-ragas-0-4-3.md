---
title: "ragas 0.4.3 · dspy_adapter.create_dspy_metric appears in the wheel"
description: "A comparison of ragas 0.4.2 and 0.4.3 locates a change at dspy_adapter.create_dspy_metric. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-01-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-13", "source": "https://pypi.org/project/ragas/0.4.3/#files", "publisher": "ragas · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 ragas 0.4.2 与 0.4.3 的 Python 源文件，本次记录定位到 dspy_adapter.create_dspy_metric。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.4.2 with 0.4.3

The inspected source contains a definition for `ragas.optimizers.dspy_adapter.create_dspy_metric` in 0.4.3. The corresponding path in the other wheel has no matching definition.

Named parameters: `loss`, `metric_name`

Parameters with no declared default include `loss`, `metric_name`.

## Inspect both wheels

The comparison uses `ragas-0.4.2-py3-none-any.whl` and `ragas-0.4.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "ragas-0.4.2-py3-none-any.whl" "ragas.optimizers.dspy_adapter.create_dspy_metric"
python inspect_ai_wheel.py "ragas-0.4.3-py3-none-any.whl" "ragas.optimizers.dspy_adapter.create_dspy_metric"
```

[PyPI · 0.4.2 · 2025-12-23](https://pypi.org/project/ragas/0.4.2/#files) · [PyPI · 0.4.3 · 2026-01-13](https://pypi.org/project/ragas/0.4.3/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `create_dspy_metric`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-01/)

## Reflections

The 0.4.3 source contains a synchronous definition for `ragas.optimizers.dspy_adapter.create_dspy_metric`. The scan found none at that path in 0.4.2. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.4.2 and 0.4.3, where should it check whether `create_dspy_metric` is available?
