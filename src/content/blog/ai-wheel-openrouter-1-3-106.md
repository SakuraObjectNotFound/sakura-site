---
title: "openrouter 1.3.106 · PrivateProviders.create drops the named parameter data_policy"
description: "Comparing the 1.3.105 and 1.3.106 Python distributions reveals a change to PrivateProviders.create. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-31", "source": "https://pypi.org/project/openrouter/1.3.106/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 openrouter 的 1.3.105 和 1.3.106 两份 Python 发行文件，PrivateProviders.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.3.105 with 1.3.106

Compare the signature of `openrouter.private_providers.PrivateProviders.create` in 1.3.105 and 1.3.106. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `data_policy`

## Inspect both wheels

The comparison uses `openrouter-1.3.105-py3-none-any.whl` and `openrouter-1.3.106-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openrouter-1.3.105-py3-none-any.whl" "openrouter.private_providers.PrivateProviders.create"
python inspect_ai_wheel.py "openrouter-1.3.106-py3-none-any.whl" "openrouter.private_providers.PrivateProviders.create"
```

[PyPI · 1.3.105 · 2026-10-30](https://pypi.org/project/openrouter/1.3.105/#files) · [PyPI · 1.3.106 · 2026-10-31](https://pypi.org/project/openrouter/1.3.106/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `data_policy` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `data_policy` go when you replay a call to `create` against 1.3.106? Check the wrapper as well as the function signature.
