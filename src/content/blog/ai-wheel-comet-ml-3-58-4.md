---
title: "comet-ml 3.58.4 · connection_helpers.get_clientlib_params drops the named parameter api_key"
description: "Comparing the 3.58.3 and 3.58.4 Python distributions reveals a change to connection_helpers.get_clientlib_params. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-16", "source": "https://pypi.org/project/comet-ml/3.58.4/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 comet-ml 的 3.58.3 和 3.58.4 两份 Python 发行文件，connection_helpers.get_clientlib_params 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.58.3 with 3.58.4

Compare the signature of `comet_ml.connection.connection_helpers.get_clientlib_params` in 3.58.3 and 3.58.4. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `api_key`
- Names formerly required in the definition · `api_key`

## Inspect both wheels

The comparison uses `comet_ml-3.58.3-py3-none-any.whl` and `comet_ml-3.58.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "comet_ml-3.58.3-py3-none-any.whl" "comet_ml.connection.connection_helpers.get_clientlib_params"
python inspect_ai_wheel.py "comet_ml-3.58.4-py3-none-any.whl" "comet_ml.connection.connection_helpers.get_clientlib_params"
```

[PyPI · 3.58.3 · 2026-06-16](https://pypi.org/project/comet-ml/3.58.3/#files) · [PyPI · 3.58.4 · 2026-07-16](https://pypi.org/project/comet-ml/3.58.4/#files)

## A regression check for your project

Search your call sites for `api_key`. Trace one value through the wrapper down to `get_clientlib_params`. Test the call with the same input on 3.58.3 and 3.58.4, and check where each version consumes that value.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `api_key` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `api_key` go when you replay a call to `get_clientlib_params` against 3.58.4? Check the wrapper as well as the function signature.
