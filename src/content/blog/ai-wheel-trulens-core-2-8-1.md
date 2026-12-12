---
title: "trulens-core 2.8.1 · Evaluator.get_last_error appears in the wheel"
description: "A comparison of trulens-core 2.8.0 and 2.8.1 locates a change at Evaluator.get_last_error. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-14", "source": "https://pypi.org/project/trulens-core/2.8.1/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 trulens-core 2.8.0 与 2.8.1 的 Python 源文件，本次记录定位到 Evaluator.get_last_error。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.8.0 with 2.8.1

The inspected source contains a definition for `trulens.core.utils.evaluator.Evaluator.get_last_error` in 2.8.1. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `trulens_core-2.8.0-py3-none-any.whl` and `trulens_core-2.8.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trulens_core-2.8.0-py3-none-any.whl" "trulens.core.utils.evaluator.Evaluator.get_last_error"
python inspect_ai_wheel.py "trulens_core-2.8.1-py3-none-any.whl" "trulens.core.utils.evaluator.Evaluator.get_last_error"
```

[PyPI · 2.8.0 · 2026-04-30](https://pypi.org/project/trulens-core/2.8.0/#files) · [PyPI · 2.8.1 · 2026-05-14](https://pypi.org/project/trulens-core/2.8.1/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `get_last_error`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would look up references to `get_last_error` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.8.0 and 2.8.1, where should it check whether `get_last_error` is available?
