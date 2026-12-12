---
title: "weave 0.52.38 · api.init adds the named parameter postprocess_inputs"
description: "Comparing the 0.52.37 and 0.52.38 Python distributions reveals a change to api.init. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/weave/0.52.38/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 weave 的 0.52.37 和 0.52.38 两份 Python 发行文件，api.init 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `weave.trace.api.init` shows the following differences.

- New named parameters · `postprocess_inputs`, `postprocess_output`, `attributes`

## How to check the evidence

The comparison uses `weave-0.52.37-py3-none-any.whl` and `weave-0.52.38-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weave-0.52.37-py3-none-any.whl" "weave.trace.api.init"
python inspect_ai_wheel.py "weave-0.52.38-py3-none-any.whl" "weave.trace.api.init"
```

[PyPI · 0.52.37 · 2026-04-17](https://pypi.org/project/weave/0.52.37/#files) · [PyPI · 0.52.38 · 2026-04-29](https://pypi.org/project/weave/0.52.38/#files)

## A regression exercise for the application

Fix one expected result and one known miss. Keep each record ID, score and denominator before comparing the aggregate.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `postprocess_inputs` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Could the two records have exchanged scores while leaving the total unchanged?
