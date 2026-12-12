---
title: "pydantic-ai-slim 2.21.0 · UsageLimits.check_per_request_input_tokens appears in the wheel"
description: "A comparison of pydantic-ai-slim 2.20.0 and 2.21.0 locates a change at UsageLimits.check_per_request_input_tokens. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/pydantic-ai-slim/2.21.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 pydantic-ai-slim 2.20.0 与 2.21.0 的 Python 源文件，本次记录定位到 UsageLimits.check_per_request_input_tokens。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.20.0 with 2.21.0

The inspected source contains a definition for `pydantic_ai.usage.UsageLimits.check_per_request_input_tokens` in 2.21.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `request_input_tokens`

Parameters with no declared default include `request_input_tokens`.

## Inspect both wheels

The comparison uses `pydantic_ai_slim-2.20.0-py3-none-any.whl` and `pydantic_ai_slim-2.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-2.20.0-py3-none-any.whl" "pydantic_ai.usage.UsageLimits.check_per_request_input_tokens"
python inspect_ai_wheel.py "pydantic_ai_slim-2.21.0-py3-none-any.whl" "pydantic_ai.usage.UsageLimits.check_per_request_input_tokens"
```

[PyPI · 2.20.0 · 2026-07-29](https://pypi.org/project/pydantic-ai-slim/2.20.0/#files) · [PyPI · 2.21.0 · 2026-07-30](https://pypi.org/project/pydantic-ai-slim/2.21.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `check_per_request_input_tokens`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

The 2.21.0 source contains a synchronous definition for `pydantic_ai.usage.UsageLimits.check_per_request_input_tokens`. The scan found none at that path in 2.20.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.20.0 and 2.21.0, where should it check whether `check_per_request_input_tokens` is available?
