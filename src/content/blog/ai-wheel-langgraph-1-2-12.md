---
title: "langgraph 1.2.12 · types.interrupt adds the named parameter response_schema"
description: "Compare types.interrupt in langgraph 1.2.11 and 1.2.12. The newer signature names response_schema explicitly. Wrote your own list of allowed arguments? Time to dust it off."
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://pypi.org/project/langgraph/1.2.12/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "从 langgraph 1.2.11 升到 1.2.12，response_schema 出现在 types.interrupt 的显式形参里。如果你手写过参数白名单，现在适合翻出来看看。"
updatedDate: 2026-12-12
---

## Comparing 1.2.11 with 1.2.12

Compare the signature of `langgraph.types.interrupt` in 1.2.11 and 1.2.12. Start with the arguments your application passes by name.

- New named parameters · `response_schema`

## Inspect both wheels

The comparison uses `langgraph-1.2.11-py3-none-any.whl` and `langgraph-1.2.12-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph-1.2.11-py3-none-any.whl" "langgraph.types.interrupt"
python inspect_ai_wheel.py "langgraph-1.2.12-py3-none-any.whl" "langgraph.types.interrupt"
```

[PyPI · 1.2.11 · 2026-08-11](https://pypi.org/project/langgraph/1.2.11/#files) · [PyPI · 1.2.12 · 2026-09-21](https://pypi.org/project/langgraph/1.2.12/#files)

## A regression check for your project

Take a working 1.2.11 call to `interrupt` and repeat it on 1.2.12 with the same arguments. Then pass `response_schema` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.12.

[This month in AI](/ai/month/2026-09/)

## Reflections

`langgraph.types.interrupt` gained `response_schema` with a default in 1.2.12. I would first replay the call used in 1.2.11, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `interrupt` use when you omit `response_schema` in 1.2.12? Which observable result would you compare with 1.2.11?
