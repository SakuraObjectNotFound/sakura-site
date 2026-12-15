---
title: "strands-agents 1.24.0 · Tracer.end_model_invoke_span drops the named parameter error"
description: "Pause before pasting that example. One old friend has moved out of the parentheses. From strands-agents 1.23.0 to 1.24.0, Tracer.end_model_invoke_span drops error from its explicit parameter list."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/strands-agents/1.24.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "旧示例先别一键复制，括号里有位老朋友搬走了。strands-agents 1.23.0 → 1.24.0，Tracer.end_model_invoke_span 不再显式列出 error。"
updatedDate: 2026-12-12
---

## Comparing 1.23.0 with 1.24.0

Compare the signature of `strands.telemetry.tracer.Tracer.end_model_invoke_span` in 1.23.0 and 1.24.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `error`

## Inspect both wheels

The comparison uses `strands_agents-1.23.0-py3-none-any.whl` and `strands_agents-1.24.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "strands_agents-1.23.0-py3-none-any.whl" "strands.telemetry.tracer.Tracer.end_model_invoke_span"
python inspect_ai_wheel.py "strands_agents-1.24.0-py3-none-any.whl" "strands.telemetry.tracer.Tracer.end_model_invoke_span"
```

[PyPI · 1.23.0 · 2026-01-21](https://pypi.org/project/strands-agents/1.23.0/#files) · [PyPI · 1.24.0 · 2026-01-29](https://pypi.org/project/strands-agents/1.24.0/#files)

## A regression check for your project

Search your call sites for `error`. Trace one value through the wrapper down to `end_model_invoke_span`. Test the call with the same input on 1.23.0 and 1.24.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-01/)

## Reflections

For `strands-agents 1.24.0`, I would search configuration dictionaries for `error`. The signature of `strands.telemetry.tracer.Tracer.end_model_invoke_span` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `error` go when you replay a call to `end_model_invoke_span` against 1.24.0? Check the wrapper as well as the function signature.
