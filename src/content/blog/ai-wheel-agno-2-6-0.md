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
updatedDate: 2026-12-12
---

## Comparing 2.5.17 with 2.6.0

Compare the signature of `agno.tools.scrapegraph.ScrapeGraphTools.searchscraper` in 2.5.17 and 2.6.0. Start with the arguments your application passes by name.

- New named parameters · `query`
- Names found only in the earlier definition · `user_prompt`
- New names without a default · `query`
- Names formerly required in the definition · `user_prompt`

## Inspect both wheels

The comparison uses `agno-2.5.17-py3-none-any.whl` and `agno-2.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "agno-2.5.17-py3-none-any.whl" "agno.tools.scrapegraph.ScrapeGraphTools.searchscraper"
python inspect_ai_wheel.py "agno-2.6.0-py3-none-any.whl" "agno.tools.scrapegraph.ScrapeGraphTools.searchscraper"
```

[PyPI · 2.5.17 · 2026-04-15](https://pypi.org/project/agno/2.5.17/#files) · [PyPI · 2.6.0 · 2026-04-23](https://pypi.org/project/agno/2.6.0/#files)

## A regression check for your project

Find a call to `searchscraper` in your tests that worked with 2.5.17. Bind its arguments against the 2.6.0 signature. Record where `query` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `query` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `query`? What should happen if it reaches `searchscraper` without that value?
