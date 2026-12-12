---
title: "langgraph-checkpoint 4.0.1 · BaseCheckpointSaver.with_allowlist appears in the wheel"
description: "A comparison of langgraph-checkpoint 4.0.0 and 4.0.1 locates a change at BaseCheckpointSaver.with_allowlist. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-02-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-27", "source": "https://pypi.org/project/langgraph-checkpoint/4.0.1/#files", "publisher": "langgraph-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langgraph-checkpoint 4.0.0 与 4.0.1 的 Python 源文件，本次记录定位到 BaseCheckpointSaver.with_allowlist。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 4.0.0 with 4.0.1

The inspected source contains a definition for `langgraph.checkpoint.base.BaseCheckpointSaver.with_allowlist` in 4.0.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `extra_allowlist`

Parameters with no declared default include `extra_allowlist`.

## Inspect both wheels

The comparison uses `langgraph_checkpoint-4.0.0-py3-none-any.whl` and `langgraph_checkpoint-4.0.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph_checkpoint-4.0.0-py3-none-any.whl" "langgraph.checkpoint.base.BaseCheckpointSaver.with_allowlist"
python inspect_ai_wheel.py "langgraph_checkpoint-4.0.1-py3-none-any.whl" "langgraph.checkpoint.base.BaseCheckpointSaver.with_allowlist"
```

[PyPI · 4.0.0 · 2026-01-12](https://pypi.org/project/langgraph-checkpoint/4.0.0/#files) · [PyPI · 4.0.1 · 2026-02-27](https://pypi.org/project/langgraph-checkpoint/4.0.1/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `with_allowlist`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-02/)

## Reflections

The 4.0.1 source contains a synchronous definition for `langgraph.checkpoint.base.BaseCheckpointSaver.with_allowlist`. The scan found none at that path in 4.0.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 4.0.0 and 4.0.1, where should it check whether `with_allowlist` is available?
