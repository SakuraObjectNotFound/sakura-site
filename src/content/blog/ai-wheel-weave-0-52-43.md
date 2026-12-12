---
title: "weave 0.52.43 · llm_completion.lite_llm_completion drops the named parameter return_type"
description: "Comparing the 0.52.42 and 0.52.43 Python distributions reveals a change to llm_completion.lite_llm_completion. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-15", "source": "https://pypi.org/project/weave/0.52.43/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 weave 的 0.52.42 和 0.52.43 两份 Python 发行文件，llm_completion.lite_llm_completion 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.52.42 with 0.52.43

Compare the signature of `weave.trace_server.llm_completion.lite_llm_completion` in 0.52.42 and 0.52.43. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `return_type`

## Inspect both wheels

The comparison uses `weave-0.52.42-py3-none-any.whl` and `weave-0.52.43-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weave-0.52.42-py3-none-any.whl" "weave.trace_server.llm_completion.lite_llm_completion"
python inspect_ai_wheel.py "weave-0.52.43-py3-none-any.whl" "weave.trace_server.llm_completion.lite_llm_completion"
```

[PyPI · 0.52.42 · 2026-06-02](https://pypi.org/project/weave/0.52.42/#files) · [PyPI · 0.52.43 · 2026-06-15](https://pypi.org/project/weave/0.52.43/#files)

## A regression check for your project

Search your call sites for `return_type`. Trace one value through the wrapper down to `lite_llm_completion`. Test the call with the same input on 0.52.42 and 0.52.43, and check where each version consumes that value.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `return_type` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `return_type` go when you replay a call to `lite_llm_completion` against 0.52.43? Check the wrapper as well as the function signature.
