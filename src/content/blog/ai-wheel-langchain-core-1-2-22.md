---
title: "langchain-core 1.2.22 · loading.load_prompt adds the named parameter allow_dangerous_paths"
description: "Comparing the 1.2.21 and 1.2.22 Python distributions reveals a change to loading.load_prompt. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-24", "source": "https://pypi.org/project/langchain-core/1.2.22/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-core 的 1.2.21 和 1.2.22 两份 Python 发行文件，loading.load_prompt 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.2.21 with 1.2.22

Compare the signature of `langchain_core.prompts.loading.load_prompt` in 1.2.21 and 1.2.22. Start with the arguments your application passes by name.

- New named parameters · `allow_dangerous_paths`

## Inspect both wheels

The comparison uses `langchain_core-1.2.21-py3-none-any.whl` and `langchain_core-1.2.22-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_core-1.2.21-py3-none-any.whl" "langchain_core.prompts.loading.load_prompt"
python inspect_ai_wheel.py "langchain_core-1.2.22-py3-none-any.whl" "langchain_core.prompts.loading.load_prompt"
```

[PyPI · 1.2.21 · 2026-03-23](https://pypi.org/project/langchain-core/1.2.21/#files) · [PyPI · 1.2.22 · 2026-03-24](https://pypi.org/project/langchain-core/1.2.22/#files)

## A regression check for your project

Take a working 1.2.21 call to `load_prompt` and repeat it on 1.2.22 with the same arguments. Then pass `allow_dangerous_paths` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.22.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `allow_dangerous_paths` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `load_prompt` use when you omit `allow_dangerous_paths` in 1.2.22? Which observable result would you compare with 1.2.21?
