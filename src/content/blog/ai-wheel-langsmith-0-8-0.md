---
title: "langsmith 0.8.0 · Client.pull_prompt adds the named parameter dangerously_pull_public_prompt"
description: "Comparing the 0.7.38 and 0.8.0 Python distributions reveals a change to Client.pull_prompt. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-30", "source": "https://pypi.org/project/langsmith/0.8.0/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langsmith 的 0.7.38 和 0.8.0 两份 Python 发行文件，Client.pull_prompt 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.7.38 with 0.8.0

Compare the signature of `langsmith.client.Client.pull_prompt` in 0.7.38 and 0.8.0. Start with the arguments your application passes by name.

- New named parameters · `dangerously_pull_public_prompt`

## Inspect both wheels

The comparison uses `langsmith-0.7.38-py3-none-any.whl` and `langsmith-0.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langsmith-0.7.38-py3-none-any.whl" "langsmith.client.Client.pull_prompt"
python inspect_ai_wheel.py "langsmith-0.8.0-py3-none-any.whl" "langsmith.client.Client.pull_prompt"
```

[PyPI · 0.7.38 · 2026-04-29](https://pypi.org/project/langsmith/0.7.38/#files) · [PyPI · 0.8.0 · 2026-04-30](https://pypi.org/project/langsmith/0.8.0/#files)

## A regression check for your project

Take a working 0.7.38 call to `pull_prompt` and repeat it on 0.8.0 with the same arguments. Then pass `dangerously_pull_public_prompt` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.8.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `dangerously_pull_public_prompt` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `pull_prompt` use when you omit `dangerously_pull_public_prompt` in 0.8.0? Which observable result would you compare with 0.7.38?
