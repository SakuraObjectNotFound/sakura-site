---
title: "deepeval 3.9.8 · utils.validate_evaluate_inputs drops the named parameter goldens"
description: "Comparing the 3.9.7 and 3.9.8 Python distributions reveals a change to utils.validate_evaluate_inputs. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-26", "source": "https://pypi.org/project/deepeval/3.9.8/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 deepeval 的 3.9.7 和 3.9.8 两份 Python 发行文件，utils.validate_evaluate_inputs 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `deepeval.evaluate.utils.validate_evaluate_inputs` shows the following differences.

- Names found only in the earlier definition · `goldens`, `observed_callback`

## How to check the evidence

The comparison uses `deepeval-3.9.7-py3-none-any.whl` and `deepeval-3.9.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "deepeval-3.9.7-py3-none-any.whl" "deepeval.evaluate.utils.validate_evaluate_inputs"
python inspect_ai_wheel.py "deepeval-3.9.8-py3-none-any.whl" "deepeval.evaluate.utils.validate_evaluate_inputs"
```

[PyPI · 3.9.7 · 2026-04-14](https://pypi.org/project/deepeval/3.9.7/#files) · [PyPI · 3.9.8 · 2026-04-26](https://pypi.org/project/deepeval/3.9.8/#files)

## A regression exercise for the application

Fix one expected result and one known miss. Keep each record ID, score and denominator before comparing the aggregate.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `goldens` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Could the two records have exchanged scores while leaving the total unchanged?
