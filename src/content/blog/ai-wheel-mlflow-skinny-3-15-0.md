---
title: "mlflow-skinny 3.15.0 · api.get_config adds the named parameter request"
description: "Comparing the 3.14.0 and 3.15.0 Python distributions reveals a change to api.get_config. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/mlflow-skinny/3.15.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 mlflow-skinny 的 3.14.0 和 3.15.0 两份 Python 发行文件，api.get_config 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.14.0 with 3.15.0

Compare the signature of `mlflow.server.assistant.api.get_config` in 3.14.0 and 3.15.0. Start with the arguments your application passes by name.

- New named parameters · `request`
- New names without a default · `request`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.14.0-py3-none-any.whl` and `mlflow_skinny-3.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.14.0-py3-none-any.whl" "mlflow.server.assistant.api.get_config"
python inspect_ai_wheel.py "mlflow_skinny-3.15.0-py3-none-any.whl" "mlflow.server.assistant.api.get_config"
```

[PyPI · 3.14.0 · 2026-06-17](https://pypi.org/project/mlflow-skinny/3.14.0/#files) · [PyPI · 3.15.0 · 2026-07-31](https://pypi.org/project/mlflow-skinny/3.15.0/#files)

## A regression check for your project

Find a call to `get_config` in your tests that worked with 3.14.0. Bind its arguments against the 3.15.0 signature. Record where `request` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `request` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `request`? What should happen if it reaches `get_config` without that value?
