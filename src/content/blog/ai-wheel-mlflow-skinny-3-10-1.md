---
title: "mlflow-skinny 3.10.1 · autolog.autolog adds the named parameter disable_openai_agent_tracer"
description: "Comparing the 3.10.0 and 3.10.1 Python distributions reveals a change to autolog.autolog. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-05", "source": "https://pypi.org/project/mlflow-skinny/3.10.1/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 mlflow-skinny 的 3.10.0 和 3.10.1 两份 Python 发行文件，autolog.autolog 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.10.0 with 3.10.1

Compare the signature of `mlflow.openai.autolog.autolog` in 3.10.0 and 3.10.1. Start with the arguments your application passes by name.

- New named parameters · `disable_openai_agent_tracer`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.10.0-py3-none-any.whl` and `mlflow_skinny-3.10.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.10.0-py3-none-any.whl" "mlflow.openai.autolog.autolog"
python inspect_ai_wheel.py "mlflow_skinny-3.10.1-py3-none-any.whl" "mlflow.openai.autolog.autolog"
```

[PyPI · 3.10.0 · 2026-02-20](https://pypi.org/project/mlflow-skinny/3.10.0/#files) · [PyPI · 3.10.1 · 2026-03-05](https://pypi.org/project/mlflow-skinny/3.10.1/#files)

## A regression check for your project

Take a working 3.10.0 call to `autolog` and repeat it on 3.10.1 with the same arguments. Then pass `disable_openai_agent_tracer` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.10.1.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `disable_openai_agent_tracer` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `autolog` use when you omit `disable_openai_agent_tracer` in 3.10.1? Which observable result would you compare with 3.10.0?
