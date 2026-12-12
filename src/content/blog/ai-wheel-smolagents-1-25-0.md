---
title: "smolagents 1.25.0 · SafeSerializer.dumps appears in the wheel"
description: "A comparison of smolagents 1.24.0 and 1.25.0 locates a change at SafeSerializer.dumps. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-14", "source": "https://pypi.org/project/smolagents/1.25.0/#files", "publisher": "smolagents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 smolagents 1.24.0 与 1.25.0 的 Python 源文件，本次记录定位到 SafeSerializer.dumps。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.24.0 with 1.25.0

The inspected source contains a definition for `smolagents.serialization.SafeSerializer.dumps` in 1.25.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `obj`, `allow_pickle`

Parameters with no declared default include `obj`.

## Inspect both wheels

The comparison uses `smolagents-1.24.0-py3-none-any.whl` and `smolagents-1.25.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "smolagents-1.24.0-py3-none-any.whl" "smolagents.serialization.SafeSerializer.dumps"
python inspect_ai_wheel.py "smolagents-1.25.0-py3-none-any.whl" "smolagents.serialization.SafeSerializer.dumps"
```

[PyPI · 1.24.0 · 2026-01-16](https://pypi.org/project/smolagents/1.24.0/#files) · [PyPI · 1.25.0 · 2026-05-14](https://pypi.org/project/smolagents/1.25.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `dumps`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

The 1.25.0 source contains a synchronous definition for `smolagents.serialization.SafeSerializer.dumps`. The scan found none at that path in 1.24.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.24.0 and 1.25.0, where should it check whether `dumps` is available?
