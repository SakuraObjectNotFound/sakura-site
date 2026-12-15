---
title: "pydantic-ai-slim 2.52.0 · x_search.x_search_tool now requires native_tool"
description: "pydantic-ai-slim 1.107.7 → 2.52.0 adds native_tool to the parameters without defaults in x_search.x_search_tool. Can you still hand in a blank here?"
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/pydantic-ai-slim/2.52.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "pydantic-ai-slim 1.107.7 → 2.52.0，x_search.x_search_tool 的无默认值形参里多了 native_tool。这格还能交白卷吗？"
updatedDate: 2026-12-12
---

## Comparing 1.107.7 with 2.52.0

Compare the signature of `pydantic_ai.common_tools.x_search.x_search_tool` in 1.107.7 and 2.52.0. Start with the arguments your application passes by name.

- New names without a default · `native_tool`

## Inspect both wheels

The comparison uses `pydantic_ai_slim-1.107.7-py3-none-any.whl` and `pydantic_ai_slim-2.52.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.107.7-py3-none-any.whl" "pydantic_ai.common_tools.x_search.x_search_tool"
python inspect_ai_wheel.py "pydantic_ai_slim-2.52.0-py3-none-any.whl" "pydantic_ai.common_tools.x_search.x_search_tool"
```

[PyPI · 1.107.7 · 2026-09-30](https://pypi.org/project/pydantic-ai-slim/1.107.7/#files) · [PyPI · 2.52.0 · 2026-09-30](https://pypi.org/project/pydantic-ai-slim/2.52.0/#files)

## A regression check for your project

Find a call to `x_search_tool` in your tests that worked with 1.107.7. Bind its arguments against the 2.52.0 signature. Record where `native_tool` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would keep one call to `pydantic_ai.common_tools.x_search.x_search_tool` that omits `native_tool`. The 1.107.7 signature did not require it, but 2.52.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `native_tool`? What should happen if it reaches `x_search_tool` without that value?
