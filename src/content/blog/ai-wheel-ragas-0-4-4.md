---
title: "ragas 0.4.4 · base.llm_factory adds the named parameter mode"
description: "Comparing the 0.4.3 and 0.4.4 Python distributions reveals a change to base.llm_factory. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-14", "source": "https://pypi.org/project/ragas/0.4.4/#files", "publisher": "ragas · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 ragas 的 0.4.3 和 0.4.4 两份 Python 发行文件，base.llm_factory 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `ragas.llms.base.llm_factory` shows the following differences.

- New named parameters · `mode`

## How to check the evidence

The comparison uses `ragas-0.4.3-py3-none-any.whl` and `ragas-0.4.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "ragas-0.4.3-py3-none-any.whl" "ragas.llms.base.llm_factory"
python inspect_ai_wheel.py "ragas-0.4.4-py3-none-any.whl" "ragas.llms.base.llm_factory"
```

[PyPI · 0.4.3 · 2026-01-13](https://pypi.org/project/ragas/0.4.3/#files) · [PyPI · 0.4.4 · 2026-11-14](https://pypi.org/project/ragas/0.4.4/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `mode` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to base.llm_factory before release?
