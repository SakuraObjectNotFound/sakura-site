---
title: "lm-eval 0.4.10 · utils.truncate_tokens adds the named parameter side"
description: "Comparing the 0.4.9 and 0.4.10 Python distributions reveals a change to utils.truncate_tokens. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-27", "source": "https://pypi.org/project/lm-eval/0.4.10/#files", "publisher": "lm-eval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 lm-eval 的 0.4.9 和 0.4.10 两份 Python 发行文件，utils.truncate_tokens 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `lm_eval.models.utils.truncate_tokens` shows the following differences.

- New named parameters · `side`
- Names found only in the earlier definition · `tokenizer`, `strategy`
- Names formerly required in the definition · `tokenizer`

## How to check the evidence

The comparison uses `lm_eval-0.4.9-py3-none-any.whl` and `lm_eval-0.4.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "lm_eval-0.4.9-py3-none-any.whl" "lm_eval.models.utils.truncate_tokens"
python inspect_ai_wheel.py "lm_eval-0.4.10-py3-none-any.whl" "lm_eval.models.utils.truncate_tokens"
```

[PyPI · 0.4.9 · 2025-06-19](https://pypi.org/project/lm-eval/0.4.9/#files) · [PyPI · 0.4.10 · 2026-01-27](https://pypi.org/project/lm-eval/0.4.10/#files)

## A regression exercise for the application

Keep an empty input, an accented character and trailing whitespace as separate cases. Compare lengths and values after a round trip.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `side` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which fixture could look unchanged on screen while differing in a character-by-character comparison?
