---
title: "pydantic-ai-slim 2.0.0 · image_generation.image_generation_tool now requires native_tool"
description: "Can you still hand in a blank here? pydantic-ai-slim 1.107.0 → 2.0.0 adds native_tool to the parameters without defaults in image_generation.image_generation_tool."
pubDate: 2026-06-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-23", "source": "https://pypi.org/project/pydantic-ai-slim/2.0.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "这格还能交白卷吗？pydantic-ai-slim 1.107.0 → 2.0.0，image_generation.image_generation_tool 的无默认值形参里多了 native_tool。"
updatedDate: 2026-12-12
---

## Comparing 1.107.0 with 2.0.0

Compare the signature of `pydantic_ai.common_tools.image_generation.image_generation_tool` in 1.107.0 and 2.0.0. Start with the arguments your application passes by name.

- New names without a default · `native_tool`

## Inspect both wheels

The comparison uses `pydantic_ai_slim-1.107.0-py3-none-any.whl` and `pydantic_ai_slim-2.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.107.0-py3-none-any.whl" "pydantic_ai.common_tools.image_generation.image_generation_tool"
python inspect_ai_wheel.py "pydantic_ai_slim-2.0.0-py3-none-any.whl" "pydantic_ai.common_tools.image_generation.image_generation_tool"
```

[PyPI · 1.107.0 · 2026-06-10](https://pypi.org/project/pydantic-ai-slim/1.107.0/#files) · [PyPI · 2.0.0 · 2026-06-23](https://pypi.org/project/pydantic-ai-slim/2.0.0/#files)

## A regression check for your project

Find a call to `image_generation_tool` in your tests that worked with 1.107.0. Bind its arguments against the 2.0.0 signature. Record where `native_tool` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would keep one call to `pydantic_ai.common_tools.image_generation.image_generation_tool` that omits `native_tool`. The 1.107.0 signature did not require it, but 2.0.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `native_tool`? What should happen if it reaches `image_generation_tool` without that value?
