---
title: "langchain 1.3.0 · factory.create_agent adds the named parameter transformers"
description: "Comparing the 1.2.18 and 1.3.0 Python distributions reveals a change to factory.create_agent. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-12", "source": "https://pypi.org/project/langchain/1.3.0/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain 的 1.2.18 和 1.3.0 两份 Python 发行文件，factory.create_agent 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.2.18 with 1.3.0

Compare the signature of `langchain.agents.factory.create_agent` in 1.2.18 and 1.3.0. Start with the arguments your application passes by name.

- New named parameters · `transformers`

## Inspect both wheels

The comparison uses `langchain-1.2.18-py3-none-any.whl` and `langchain-1.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain-1.2.18-py3-none-any.whl" "langchain.agents.factory.create_agent"
python inspect_ai_wheel.py "langchain-1.3.0-py3-none-any.whl" "langchain.agents.factory.create_agent"
```

[PyPI · 1.2.18 · 2026-05-08](https://pypi.org/project/langchain/1.2.18/#files) · [PyPI · 1.3.0 · 2026-05-12](https://pypi.org/project/langchain/1.3.0/#files)

## A regression check for your project

Take a working 1.2.18 call to `create_agent` and repeat it on 1.3.0 with the same arguments. Then pass `transformers` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.3.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `transformers` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create_agent` use when you omit `transformers` in 1.3.0? Which observable result would you compare with 1.2.18?
