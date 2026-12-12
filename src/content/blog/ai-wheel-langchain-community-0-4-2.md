---
title: "langchain-community 0.4.2 · FAISS.load_local adds the named parameter io_flags"
description: "Comparing the 0.4.1 and 0.4.2 Python distributions reveals a change to FAISS.load_local. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-22", "source": "https://pypi.org/project/langchain-community/0.4.2/#files", "publisher": "langchain-community · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-community 的 0.4.1 和 0.4.2 两份 Python 发行文件，FAISS.load_local 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.4.1 with 0.4.2

Compare the signature of `langchain_community.vectorstores.faiss.FAISS.load_local` in 0.4.1 and 0.4.2. Start with the arguments your application passes by name.

- New named parameters · `io_flags`

## Inspect both wheels

The comparison uses `langchain_community-0.4.1-py3-none-any.whl` and `langchain_community-0.4.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_community-0.4.1-py3-none-any.whl" "langchain_community.vectorstores.faiss.FAISS.load_local"
python inspect_ai_wheel.py "langchain_community-0.4.2-py3-none-any.whl" "langchain_community.vectorstores.faiss.FAISS.load_local"
```

[PyPI · 0.4.1 · 2025-10-27](https://pypi.org/project/langchain-community/0.4.1/#files) · [PyPI · 0.4.2 · 2026-05-22](https://pypi.org/project/langchain-community/0.4.2/#files)

## A regression check for your project

Take a working 0.4.1 call to `load_local` and repeat it on 0.4.2 with the same arguments. Then pass `io_flags` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.4.2.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `io_flags` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `load_local` use when you omit `io_flags` in 0.4.2? Which observable result would you compare with 0.4.1?
