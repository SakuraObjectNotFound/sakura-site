---
title: "langsmith 0.10.0 · otel.get_langsmith_run_url_for_span appears in the wheel"
description: "A comparison of langsmith 0.9.8 and 0.10.0 locates a change at otel.get_langsmith_run_url_for_span. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-07-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-08", "source": "https://pypi.org/project/langsmith/0.10.0/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 langsmith 0.9.8 与 0.10.0 的 Python 源文件，本次记录定位到 otel.get_langsmith_run_url_for_span。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `langsmith.integrations.otel.get_langsmith_run_url_for_span` in 0.10.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `span`, `project_id`, `client`

Parameters with no declared default include `span`, `project_id`.

## How to check the evidence

The comparison uses `langsmith-0.9.8-py3-none-any.whl` and `langsmith-0.10.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langsmith-0.9.8-py3-none-any.whl" "langsmith.integrations.otel.get_langsmith_run_url_for_span"
python inspect_ai_wheel.py "langsmith-0.10.0-py3-none-any.whl" "langsmith.integrations.otel.get_langsmith_run_url_for_span"
```

[PyPI · 0.9.8 · 2026-07-06](https://pypi.org/project/langsmith/0.9.8/#files) · [PyPI · 0.10.0 · 2026-07-08](https://pypi.org/project/langsmith/0.10.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would look up references to `get_langsmith_run_url_for_span` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
