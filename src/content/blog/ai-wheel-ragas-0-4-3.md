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
---

## What changed in the distributions

The inspected source contains a definition for `ragas.optimizers.dspy_adapter.create_dspy_metric` in 0.4.3. The corresponding path in the other wheel has no matching definition.

Named parameters: `loss`, `metric_name`

Parameters with no declared default include `loss`, `metric_name`.

## How to check the evidence

The comparison uses `ragas-0.4.2-py3-none-any.whl` and `ragas-0.4.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "ragas-0.4.2-py3-none-any.whl" "ragas.optimizers.dspy_adapter.create_dspy_metric"
python inspect_ai_wheel.py "ragas-0.4.3-py3-none-any.whl" "ragas.optimizers.dspy_adapter.create_dspy_metric"
```

[PyPI · 0.4.2 · 2025-12-23](https://pypi.org/project/ragas/0.4.2/#files) · [PyPI · 0.4.3 · 2026-01-13](https://pypi.org/project/ragas/0.4.3/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would look up references to `create_dspy_metric` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

How would you verify ordering when both versions receive the same records?
