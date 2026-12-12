---
title: "mistralai 2.7.0 · SearchIndexes.set_index_summary adds the named parameter language"
description: "Comparing the 2.6.0 and 2.7.0 Python distributions reveals a change to SearchIndexes.set_index_summary. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-17", "source": "https://pypi.org/project/mistralai/2.7.0/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 mistralai 的 2.6.0 和 2.7.0 两份 Python 发行文件，SearchIndexes.set_index_summary 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.6.0 with 2.7.0

Compare the signature of `mistralai.client.search_indexes.SearchIndexes.set_index_summary` in 2.6.0 and 2.7.0. Start with the arguments your application passes by name.

- New named parameters · `language`, `content`, `status`, `translated`
- Names found only in the earlier definition · `summary`
- New names without a default · `language`, `content`, `status`, `translated`
- Names formerly required in the definition · `summary`

## Inspect both wheels

The comparison uses `mistralai-2.6.0-py3-none-any.whl` and `mistralai-2.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mistralai-2.6.0-py3-none-any.whl" "mistralai.client.search_indexes.SearchIndexes.set_index_summary"
python inspect_ai_wheel.py "mistralai-2.7.0-py3-none-any.whl" "mistralai.client.search_indexes.SearchIndexes.set_index_summary"
```

[PyPI · 2.6.0 · 2026-07-06](https://pypi.org/project/mistralai/2.6.0/#files) · [PyPI · 2.7.0 · 2026-07-17](https://pypi.org/project/mistralai/2.7.0/#files)

## A regression check for your project

Find a call to `set_index_summary` in your tests that worked with 2.6.0. Bind its arguments against the 2.7.0 signature. Record where `language` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `language` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `language`? What should happen if it reaches `set_index_summary` without that value?
