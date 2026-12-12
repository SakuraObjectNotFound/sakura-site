---
title: "openai-agents 0.26.2 · model_retry.stream_response_with_retry adds the named parameter reported_usage"
description: "Comparing the 0.26.1 and 0.26.2 Python distributions reveals a change to model_retry.stream_response_with_retry. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://pypi.org/project/openai-agents/0.26.2/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 openai-agents 的 0.26.1 和 0.26.2 两份 Python 发行文件，model_retry.stream_response_with_retry 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.26.1 with 0.26.2

Compare the signature of `agents.run_internal.model_retry.stream_response_with_retry` in 0.26.1 and 0.26.2. Start with the arguments your application passes by name.

- New named parameters · `reported_usage`

## Inspect both wheels

The comparison uses `openai_agents-0.26.1-py3-none-any.whl` and `openai_agents-0.26.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai_agents-0.26.1-py3-none-any.whl" "agents.run_internal.model_retry.stream_response_with_retry"
python inspect_ai_wheel.py "openai_agents-0.26.2-py3-none-any.whl" "agents.run_internal.model_retry.stream_response_with_retry"
```

[PyPI · 0.26.1 · 2026-11-30](https://pypi.org/project/openai-agents/0.26.1/#files) · [PyPI · 0.26.2 · 2026-12-01](https://pypi.org/project/openai-agents/0.26.2/#files)

## A regression check for your project

Take a working 0.26.1 call to `stream_response_with_retry` and repeat it on 0.26.2 with the same arguments. Then pass `reported_usage` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.26.2.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `reported_usage` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `stream_response_with_retry` use when you omit `reported_usage` in 0.26.2? Which observable result would you compare with 0.26.1?
