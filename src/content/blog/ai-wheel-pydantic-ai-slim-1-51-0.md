---
title: "pydantic-ai-slim 1.51.0 · Agent.to_web adds the named parameter html_source"
description: "Compare Agent.to_web in pydantic-ai-slim 1.50.0 and 1.51.0. The newer signature names html_source explicitly. Calling by name? Check your address book."
pubDate: 2026-02-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-31", "source": "https://pypi.org/project/pydantic-ai-slim/1.51.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "从 pydantic-ai-slim 1.50.0 升到 1.51.0，html_source 出现在 Agent.to_web 的显式形参里。按名字传参的朋友，请核对一下通讯录。"
updatedDate: 2026-12-12
---

## Comparing 1.50.0 with 1.51.0

Compare the signature of `pydantic_ai.agent.Agent.to_web` in 1.50.0 and 1.51.0. Start with the arguments your application passes by name.

- New named parameters · `html_source`

## Inspect both wheels

The comparison uses `pydantic_ai_slim-1.50.0-py3-none-any.whl` and `pydantic_ai_slim-1.51.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.50.0-py3-none-any.whl" "pydantic_ai.agent.Agent.to_web"
python inspect_ai_wheel.py "pydantic_ai_slim-1.51.0-py3-none-any.whl" "pydantic_ai.agent.Agent.to_web"
```

[PyPI · 1.50.0 · 2026-01-30](https://pypi.org/project/pydantic-ai-slim/1.50.0/#files) · [PyPI · 1.51.0 · 2026-01-31](https://pypi.org/project/pydantic-ai-slim/1.51.0/#files)

## A regression check for your project

Take a working 1.50.0 call to `to_web` and repeat it on 1.51.0 with the same arguments. Then pass `html_source` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.51.0.

[This month in AI](/ai/month/2026-01/)

## Reflections

`pydantic_ai.agent.Agent.to_web` gained `html_source` with a default in 1.51.0. I would first replay the call used in 1.50.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `to_web` use when you omit `html_source` in 1.51.0? Which observable result would you compare with 1.50.0?
