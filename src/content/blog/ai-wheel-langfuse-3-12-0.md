---
title: "langfuse 3.12.0 · ScoreDataType.visit adds the named parameter correction"
description: "ScoreDataType.visit names correction explicitly in langfuse 3.12.0. The 3.11.2 signature leaves it off the list. Start this round of spot the difference inside the parentheses."
pubDate: 2026-01-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-13", "source": "https://pypi.org/project/langfuse/3.12.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "ScoreDataType.visit 在 langfuse 3.12.0 明列了 correction，3.11.2 的签名没列这一项。这次找不同，从括号里开始。"
updatedDate: 2026-12-12
---

## Comparing 3.11.2 with 3.12.0

Compare the signature of `langfuse.api.resources.commons.types.score_data_type.ScoreDataType.visit` in 3.11.2 and 3.12.0. Start with the arguments your application passes by name.

- New named parameters · `correction`
- New names without a default · `correction`

## Inspect both wheels

The comparison uses `langfuse-3.11.2-py3-none-any.whl` and `langfuse-3.12.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langfuse-3.11.2-py3-none-any.whl" "langfuse.api.resources.commons.types.score_data_type.ScoreDataType.visit"
python inspect_ai_wheel.py "langfuse-3.12.0-py3-none-any.whl" "langfuse.api.resources.commons.types.score_data_type.ScoreDataType.visit"
```

[PyPI · 3.11.2 · 2025-12-23](https://pypi.org/project/langfuse/3.11.2/#files) · [PyPI · 3.12.0 · 2026-01-13](https://pypi.org/project/langfuse/3.12.0/#files)

## A regression check for your project

Find a call to `visit` in your tests that worked with 3.11.2. Bind its arguments against the 3.12.0 signature. Record where `correction` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would keep one call to `langfuse.api.resources.commons.types.score_data_type.ScoreDataType.visit` that omits `correction`. The 3.11.2 signature did not require it, but 3.12.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `correction`? What should happen if it reaches `visit` without that value?
