---
title: "dashscope 1.25.24 · Files.list appears in the wheel"
description: "A comparison of dashscope 1.25.23 and 1.25.24 locates a change at Files.list. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-23", "source": "https://pypi.org/project/dashscope/1.25.24/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "逐项比对 dashscope 1.25.23 与 1.25.24 的 Python 源文件，本次记录定位到 Files.list。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.25.23 with 1.25.24

The inspected source contains a definition for `dashscope.cli.Files.list` in 1.25.24. The corresponding path in the other wheel has no matching definition.

Named parameters: `args`

Parameters with no declared default include `args`.

## Inspect both wheels

The comparison uses `dashscope-1.25.23-py3-none-any.whl` and `dashscope-1.25.24-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dashscope-1.25.23-py3-none-any.whl" "dashscope.cli.Files.list"
python inspect_ai_wheel.py "dashscope-1.25.24-py3-none-any.whl" "dashscope.cli.Files.list"
```

[PyPI · 1.25.23 · 2026-06-18](https://pypi.org/project/dashscope/1.25.23/#files) · [PyPI · 1.25.24 · 2026-06-23](https://pypi.org/project/dashscope/1.25.24/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `list`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `list` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.25.23 and 1.25.24, where should it check whether `list` is available?
