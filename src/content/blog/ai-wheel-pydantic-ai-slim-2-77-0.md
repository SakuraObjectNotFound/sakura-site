---
title: "pydantic-ai-slim 2.77.0 · AbstractAgent.run_stream adds the named parameter compact"
description: "Another named slot. Does your call actually need to fill it? Compare AbstractAgent.run_stream in pydantic-ai-slim 2.76.0 and 2.77.0. The newer signature names compact explicitly."
pubDate: 2026-11-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-28", "source": "https://pypi.org/project/pydantic-ai-slim/2.77.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？从 pydantic-ai-slim 2.76.0 升到 2.77.0，compact 出现在 AbstractAgent.run_stream 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 2.76.0 with 2.77.0

Compare the signature of `pydantic_ai.agent.abstract.AbstractAgent.run_stream` in 2.76.0 and 2.77.0. Start with the arguments your application passes by name.

- New named parameters · `compact`

## Inspect both wheels

The comparison uses `pydantic_ai_slim-2.76.0-py3-none-any.whl` and `pydantic_ai_slim-2.77.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-2.76.0-py3-none-any.whl" "pydantic_ai.agent.abstract.AbstractAgent.run_stream"
python inspect_ai_wheel.py "pydantic_ai_slim-2.77.0-py3-none-any.whl" "pydantic_ai.agent.abstract.AbstractAgent.run_stream"
```

[PyPI · 2.76.0 · 2026-11-27](https://pypi.org/project/pydantic-ai-slim/2.76.0/#files) · [PyPI · 2.77.0 · 2026-11-28](https://pypi.org/project/pydantic-ai-slim/2.77.0/#files)

## A regression check for your project

Take a working 2.76.0 call to `run_stream` and repeat it on 2.77.0 with the same arguments. Then pass `compact` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.77.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

`pydantic_ai.agent.abstract.AbstractAgent.run_stream` gained `compact` with a default in 2.77.0. I would first replay the call used in 2.76.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `run_stream` use when you omit `compact` in 2.77.0? Which observable result would you compare with 2.76.0?
