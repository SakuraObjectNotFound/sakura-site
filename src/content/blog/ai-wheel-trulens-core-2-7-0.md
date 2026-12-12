---
title: "trulens-core 2.7.0 · Metric.on_prompt appears in the wheel"
description: "A comparison of trulens-core 2.6.0 and 2.7.0 locates a change at Metric.on_prompt. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/trulens-core/2.7.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 trulens-core 2.6.0 与 2.7.0 的 Python 源文件，本次记录定位到 Metric.on_prompt。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.6.0 with 2.7.0

The inspected source contains a definition for `trulens.core.metric.metric.Metric.on_prompt` in 2.7.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `arg`

## Inspect both wheels

The comparison uses `trulens_core-2.6.0-py3-none-any.whl` and `trulens_core-2.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trulens_core-2.6.0-py3-none-any.whl" "trulens.core.metric.metric.Metric.on_prompt"
python inspect_ai_wheel.py "trulens_core-2.7.0-py3-none-any.whl" "trulens.core.metric.metric.Metric.on_prompt"
```

[PyPI · 2.6.0 · 2026-02-03](https://pypi.org/project/trulens-core/2.6.0/#files) · [PyPI · 2.7.0 · 2026-02-19](https://pypi.org/project/trulens-core/2.7.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `on_prompt`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would look up references to `on_prompt` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.6.0 and 2.7.0, where should it check whether `on_prompt` is available?
