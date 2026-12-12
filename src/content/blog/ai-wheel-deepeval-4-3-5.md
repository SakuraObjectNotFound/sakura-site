---
title: "deepeval 4.3.5 · DuplexExchange.run adds the named parameter prepared_barge"
description: "Comparing the 4.3.4 and 4.3.5 Python distributions reveals a change to DuplexExchange.run. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://pypi.org/project/deepeval/4.3.5/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 deepeval 的 4.3.4 和 4.3.5 两份 Python 发行文件，DuplexExchange.run 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 4.3.4 with 4.3.5

Compare the signature of `deepeval.voice.duplex.DuplexExchange.run` in 4.3.4 and 4.3.5. Start with the arguments your application passes by name.

- New named parameters · `prepared_barge`, `caller_spoke`
- Names found only in the earlier definition · `barges_this_conversation`
- Names formerly required in the definition · `barges_this_conversation`

## Inspect both wheels

The comparison uses `deepeval-4.3.4-py3-none-any.whl` and `deepeval-4.3.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "deepeval-4.3.4-py3-none-any.whl" "deepeval.voice.duplex.DuplexExchange.run"
python inspect_ai_wheel.py "deepeval-4.3.5-py3-none-any.whl" "deepeval.voice.duplex.DuplexExchange.run"
```

[PyPI · 4.3.4 · 2026-11-11](https://pypi.org/project/deepeval/4.3.4/#files) · [PyPI · 4.3.5 · 2026-11-24](https://pypi.org/project/deepeval/4.3.5/#files)

## A regression check for your project

Search your call sites for `barges_this_conversation`. Trace one value through the wrapper down to `run`. Test the call with the same input on 4.3.4 and 4.3.5, and check where each version consumes that value.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `prepared_barge` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `barges_this_conversation` go when you replay a call to `run` against 4.3.5? Check the wrapper as well as the function signature.
