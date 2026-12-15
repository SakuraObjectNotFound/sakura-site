---
title: "pydantic-ai-slim 1.63.0 · Agent.tool adds the named parameter args_validator"
description: "Zoom past the package name and into the signature to spot this one. Compare Agent.tool in pydantic-ai-slim 1.62.0 and 1.63.0. The newer signature names args_validator explicitly."
pubDate: 2026-02-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-23", "source": "https://pypi.org/project/pydantic-ai-slim/1.63.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "只看包名看不出这点变化，放大到函数签名试试。从 pydantic-ai-slim 1.62.0 升到 1.63.0，args_validator 出现在 Agent.tool 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 1.62.0 with 1.63.0

Compare the signature of `pydantic_ai.agent.Agent.tool` in 1.62.0 and 1.63.0. Start with the arguments your application passes by name.

- New named parameters · `args_validator`

## Inspect both wheels

The comparison uses `pydantic_ai_slim-1.62.0-py3-none-any.whl` and `pydantic_ai_slim-1.63.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.62.0-py3-none-any.whl" "pydantic_ai.agent.Agent.tool"
python inspect_ai_wheel.py "pydantic_ai_slim-1.63.0-py3-none-any.whl" "pydantic_ai.agent.Agent.tool"
```

[PyPI · 1.62.0 · 2026-02-19](https://pypi.org/project/pydantic-ai-slim/1.62.0/#files) · [PyPI · 1.63.0 · 2026-02-23](https://pypi.org/project/pydantic-ai-slim/1.63.0/#files)

## A regression check for your project

Take a working 1.62.0 call to `tool` and repeat it on 1.63.0 with the same arguments. Then pass `args_validator` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.63.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

`pydantic_ai.agent.Agent.tool` gained `args_validator` with a default in 1.63.0. I would first replay the call used in 1.62.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `tool` use when you omit `args_validator` in 1.63.0? Which observable result would you compare with 1.62.0?
