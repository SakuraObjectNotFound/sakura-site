---
title: "lm-eval 0.4.12 · utils.chunks adds the named parameter _iter"
description: "Comparing the 0.4.11 and 0.4.12 Python distributions reveals a change to utils.chunks. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-11", "source": "https://pypi.org/project/lm-eval/0.4.12/#files", "publisher": "lm-eval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 lm-eval 的 0.4.11 和 0.4.12 两份 Python 发行文件，utils.chunks 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.4.11 with 0.4.12

Compare the signature of `lm_eval.models.utils.chunks` in 0.4.11 and 0.4.12. Start with the arguments your application passes by name.

- New named parameters · `_iter`
- Names found only in the earlier definition · `iter`
- New names without a default · `_iter`
- Names formerly required in the definition · `iter`

## Inspect both wheels

The comparison uses `lm_eval-0.4.11-py3-none-any.whl` and `lm_eval-0.4.12-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "lm_eval-0.4.11-py3-none-any.whl" "lm_eval.models.utils.chunks"
python inspect_ai_wheel.py "lm_eval-0.4.12-py3-none-any.whl" "lm_eval.models.utils.chunks"
```

[PyPI · 0.4.11 · 2026-02-13](https://pypi.org/project/lm-eval/0.4.11/#files) · [PyPI · 0.4.12 · 2026-05-11](https://pypi.org/project/lm-eval/0.4.12/#files)

## A regression check for your project

Find a call to `chunks` in your tests that worked with 0.4.11. Bind its arguments against the 0.4.12 signature. Record where `_iter` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `_iter` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `_iter`? What should happen if it reaches `chunks` without that value?
