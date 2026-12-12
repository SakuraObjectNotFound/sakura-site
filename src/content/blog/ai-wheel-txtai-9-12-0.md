---
title: "txtai 9.12.0 · APIFactory.get adds the named parameter path"
description: "Comparing the 9.11.0 and 9.12.0 Python distributions reveals a change to APIFactory.get. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/txtai/9.12.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 txtai 的 9.11.0 和 9.12.0 两份 Python 发行文件，APIFactory.get 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 9.11.0 with 9.12.0

Compare the signature of `txtai.api.factory.APIFactory.get` in 9.11.0 and 9.12.0. Start with the arguments your application passes by name.

- New named parameters · `path`, `base`
- Names found only in the earlier definition · `api`
- New names without a default · `path`
- Names formerly required in the definition · `api`

## Inspect both wheels

The comparison uses `txtai-9.11.0-py3-none-any.whl` and `txtai-9.12.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "txtai-9.11.0-py3-none-any.whl" "txtai.api.factory.APIFactory.get"
python inspect_ai_wheel.py "txtai-9.12.0-py3-none-any.whl" "txtai.api.factory.APIFactory.get"
```

[PyPI · 9.11.0 · 2026-07-01](https://pypi.org/project/txtai/9.11.0/#files) · [PyPI · 9.12.0 · 2026-07-30](https://pypi.org/project/txtai/9.12.0/#files)

## A regression check for your project

Find a call to `get` in your tests that worked with 9.11.0. Bind its arguments against the 9.12.0 signature. Record where `path` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `path` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `path`? What should happen if it reaches `get` without that value?
