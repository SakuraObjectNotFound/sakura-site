---
title: "agno 2.6.0 · ScrapeGraphTools.searchscraper adds the named parameter query"
description: "Comparing the 2.5.17 and 2.6.0 Python distributions reveals a change to ScrapeGraphTools.searchscraper. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-23", "source": "https://pypi.org/project/agno/2.6.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 agno 的 2.5.17 和 2.6.0 两份 Python 发行文件，ScrapeGraphTools.searchscraper 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `agno.tools.scrapegraph.ScrapeGraphTools.searchscraper` shows the following differences.

- New named parameters · `query`
- Names found only in the earlier definition · `user_prompt`
- New names without a default · `query`
- Names formerly required in the definition · `user_prompt`

## How to check the evidence

The comparison uses `agno-2.5.17-py3-none-any.whl` and `agno-2.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "agno-2.5.17-py3-none-any.whl" "agno.tools.scrapegraph.ScrapeGraphTools.searchscraper"
python inspect_ai_wheel.py "agno-2.6.0-py3-none-any.whl" "agno.tools.scrapegraph.ScrapeGraphTools.searchscraper"
```

[PyPI · 2.5.17 · 2026-04-15](https://pypi.org/project/agno/2.5.17/#files) · [PyPI · 2.6.0 · 2026-04-23](https://pypi.org/project/agno/2.6.0/#files)

## A regression exercise for the application

Query a three-passage collection with two paraphrases and keep the returned IDs in order.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `query` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If both queries find the same material, which aspect of the result might still change?
