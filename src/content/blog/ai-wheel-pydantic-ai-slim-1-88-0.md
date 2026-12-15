---
title: "pydantic-ai-slim 1.88.0 · ag_ui.run_ag_ui adds the named parameter allowed_file_url_schemes"
description: "Give your editor’s completion list a second look. pydantic-ai-slim 1.88.0 adds allowed_file_url_schemes to the named parameters of ag_ui.run_ag_ui compared with 1.87.0."
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/pydantic-ai-slim/1.88.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "编辑器的补全名单可以多看一眼了。pydantic-ai-slim 1.87.0 → 1.88.0，ag_ui.run_ag_ui 新增显式参数 allowed_file_url_schemes。"
updatedDate: 2026-12-12
---

## Comparing 1.87.0 with 1.88.0

Compare the signature of `pydantic_ai.ag_ui.run_ag_ui` in 1.87.0 and 1.88.0. Start with the arguments your application passes by name.

- New named parameters · `allowed_file_url_schemes`

## Inspect both wheels

The comparison uses `pydantic_ai_slim-1.87.0-py3-none-any.whl` and `pydantic_ai_slim-1.88.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.87.0-py3-none-any.whl" "pydantic_ai.ag_ui.run_ag_ui"
python inspect_ai_wheel.py "pydantic_ai_slim-1.88.0-py3-none-any.whl" "pydantic_ai.ag_ui.run_ag_ui"
```

[PyPI · 1.87.0 · 2026-04-25](https://pypi.org/project/pydantic-ai-slim/1.87.0/#files) · [PyPI · 1.88.0 · 2026-04-29](https://pypi.org/project/pydantic-ai-slim/1.88.0/#files)

## A regression check for your project

Take a working 1.87.0 call to `run_ag_ui` and repeat it on 1.88.0 with the same arguments. Then pass `allowed_file_url_schemes` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.88.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

`pydantic_ai.ag_ui.run_ag_ui` gained `allowed_file_url_schemes` with a default in 1.88.0. I would first replay the call used in 1.87.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `run_ag_ui` use when you omit `allowed_file_url_schemes` in 1.88.0? Which observable result would you compare with 1.87.0?
