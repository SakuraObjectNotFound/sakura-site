---
title: "cohere 5.21.0 · logging.create_logger appears in the wheel"
description: "A comparison of cohere 5.20.7 and 5.21.0 locates a change at logging.create_logger. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-03-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-26", "source": "https://pypi.org/project/cohere/5.21.0/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "逐项比对 cohere 5.20.7 与 5.21.0 的 Python 源文件，本次记录定位到 logging.create_logger。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 5.20.7 with 5.21.0

The inspected source contains a definition for `cohere.core.logging.create_logger` in 5.21.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `config`

## Inspect both wheels

The comparison uses `cohere-5.20.7-py3-none-any.whl` and `cohere-5.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "cohere-5.20.7-py3-none-any.whl" "cohere.core.logging.create_logger"
python inspect_ai_wheel.py "cohere-5.21.0-py3-none-any.whl" "cohere.core.logging.create_logger"
```

[PyPI · 5.20.7 · 2026-02-25](https://pypi.org/project/cohere/5.20.7/#files) · [PyPI · 5.21.0 · 2026-03-26](https://pypi.org/project/cohere/5.21.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `create_logger`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would look up references to `create_logger` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 5.20.7 and 5.21.0, where should it check whether `create_logger` is available?
