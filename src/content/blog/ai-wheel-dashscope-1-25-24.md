---
title: "dashscope 1.25.24 · Files.list appears in the wheel"
description: "Which parameters did the new definition bring along? dashscope 1.25.24 defines Files.list. The same path in 1.25.23 has no matching definition."
pubDate: 2026-06-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-23", "source": "https://pypi.org/project/dashscope/1.25.24/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "多出来的定义带了哪些形参来报到？dashscope 1.25.23 → 1.25.24，新版源码里找到了 Files.list，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 1.25.23 with 1.25.24

The inspected source contains a definition for `dashscope.cli.Files.list` in 1.25.24. The corresponding path in the other wheel has no matching definition.

Named parameters: `args`

Parameters with no declared default include `args`.

## Inspect both wheels

The comparison uses `dashscope-1.25.23-py3-none-any.whl` and `dashscope-1.25.24-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dashscope-1.25.23-py3-none-any.whl" "dashscope.cli.Files.list"
python inspect_ai_wheel.py "dashscope-1.25.24-py3-none-any.whl" "dashscope.cli.Files.list"
```

[PyPI · 1.25.23 · 2026-06-18](https://pypi.org/project/dashscope/1.25.23/#files) · [PyPI · 1.25.24 · 2026-06-23](https://pypi.org/project/dashscope/1.25.24/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `list`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

The 1.25.24 source contains a synchronous definition for `dashscope.cli.Files.list`. The scan found none at that path in 1.25.23. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.25.23 and 1.25.24, where should it check whether `list` is available?
