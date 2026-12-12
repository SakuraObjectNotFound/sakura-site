---
title: "langsmith 0.15.1 · Client.evaluate adds the named parameter upload_runs"
description: "Comparing the 0.15.0 and 0.15.1 Python distributions reveals a change to Client.evaluate. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/langsmith/0.15.1/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langsmith 的 0.15.0 和 0.15.1 两份 Python 发行文件，Client.evaluate 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.15.0 with 0.15.1

Compare the signature of `langsmith.client.Client.evaluate` in 0.15.0 and 0.15.1. Start with the arguments your application passes by name.

- New named parameters · `upload_runs`
- Names found only in the earlier definition · `upload_results`

## Inspect both wheels

The comparison uses `langsmith-0.15.0-py3-none-any.whl` and `langsmith-0.15.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langsmith-0.15.0-py3-none-any.whl" "langsmith.client.Client.evaluate"
python inspect_ai_wheel.py "langsmith-0.15.1-py3-none-any.whl" "langsmith.client.Client.evaluate"
```

[PyPI · 0.15.0 · 2026-11-17](https://pypi.org/project/langsmith/0.15.0/#files) · [PyPI · 0.15.1 · 2026-11-20](https://pypi.org/project/langsmith/0.15.1/#files)

## A regression check for your project

Search your call sites for `upload_results`. Trace one value through the wrapper down to `evaluate`. Test the call with the same input on 0.15.0 and 0.15.1, and check where each version consumes that value.

[This month in AI](/ai/month/2026-11/)

## Reflections

For `langsmith 0.15.1`, I would search configuration dictionaries for `upload_results`. The signature of `langsmith.client.Client.evaluate` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `langsmith.client.Client.evaluate`? What test would tell you whether it still controls `upload_results` after the move from 0.15.0 to 0.15.1?
