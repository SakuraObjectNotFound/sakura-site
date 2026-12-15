---
title: "agno 2.6.0 · ScrapeGraphTools.searchscraper adds the named parameter query"
description: "This name now answers roll call in the signature. ScrapeGraphTools.searchscraper names query explicitly in agno 2.6.0. The 2.5.17 signature leaves it off the list."
pubDate: 2026-04-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-23", "source": "https://pypi.org/project/agno/2.6.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "这个名字终于能在签名里点到了。ScrapeGraphTools.searchscraper 在 agno 2.6.0 明列了 query，2.5.17 的签名没列这一项。"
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

```shell
python inspect_ai_wheel.py "agno-2.5.17-py3-none-any.whl" "agno.tools.scrapegraph.ScrapeGraphTools.searchscraper"
python inspect_ai_wheel.py "agno-2.6.0-py3-none-any.whl" "agno.tools.scrapegraph.ScrapeGraphTools.searchscraper"
```

[PyPI · 2.5.17 · 2026-04-15](https://pypi.org/project/agno/2.5.17/#files) · [PyPI · 2.6.0 · 2026-04-23](https://pypi.org/project/agno/2.6.0/#files)

## A regression check for your project

Find a call to `searchscraper` in your tests that worked with 2.5.17. Bind its arguments against the 2.6.0 signature. Record where `query` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

`agno.tools.scrapegraph.ScrapeGraphTools.searchscraper` requires `query` in 2.6.0. The name `user_prompt` from 2.5.17 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `agno.tools.scrapegraph.ScrapeGraphTools.searchscraper`? What test would tell you whether it still controls `query` after the move from 2.5.17 to 2.6.0?
