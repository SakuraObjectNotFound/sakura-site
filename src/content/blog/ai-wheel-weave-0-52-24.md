---
title: "weave 0.52.24 · op.setup_dunder_weave_dict adds the named parameter op"
description: "Comparing the 0.52.23 and 0.52.24 Python distributions reveals a change to op.setup_dunder_weave_dict. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-15", "source": "https://pypi.org/project/weave/0.52.24/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 weave 的 0.52.23 和 0.52.24 两份 Python 发行文件，op.setup_dunder_weave_dict 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `weave.trace.op.setup_dunder_weave_dict` shows the following differences.

- New named parameters · `op`
- New names without a default · `op`

## How to check the evidence

The comparison uses `weave-0.52.23-py3-none-any.whl` and `weave-0.52.24-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weave-0.52.23-py3-none-any.whl" "weave.trace.op.setup_dunder_weave_dict"
python inspect_ai_wheel.py "weave-0.52.24-py3-none-any.whl" "weave.trace.op.setup_dunder_weave_dict"
```

[PyPI · 0.52.23 · 2026-01-08](https://pypi.org/project/weave/0.52.23/#files) · [PyPI · 0.52.24 · 2026-01-15](https://pypi.org/project/weave/0.52.24/#files)

## A regression exercise for the application

Fix one expected result and one known miss. Keep each record ID, score and denominator before comparing the aggregate.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `op` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Could the two records have exchanged scores while leaving the total unchanged?
