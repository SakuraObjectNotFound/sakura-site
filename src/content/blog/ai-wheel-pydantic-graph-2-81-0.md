---
title: "pydantic-graph 2.81.0 · GraphBuilder.join adds the named parameter takes_ctx"
description: "Another named slot. Does your call actually need to fill it? Compare GraphBuilder.join in pydantic-graph 1.107.12 and 2.81.0. The newer signature names takes_ctx explicitly."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/pydantic-graph/2.81.0/#files", "publisher": "pydantic-graph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？从 pydantic-graph 1.107.12 升到 2.81.0，takes_ctx 出现在 GraphBuilder.join 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 1.107.12 with 2.81.0

Compare the signature of `pydantic_graph.graph_builder.GraphBuilder.join` in 1.107.12 and 2.81.0. Start with the arguments your application passes by name.

- New named parameters · `takes_ctx`

## Inspect both wheels

The comparison uses `pydantic_graph-1.107.12-py3-none-any.whl` and `pydantic_graph-2.81.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_graph-1.107.12-py3-none-any.whl" "pydantic_graph.graph_builder.GraphBuilder.join"
python inspect_ai_wheel.py "pydantic_graph-2.81.0-py3-none-any.whl" "pydantic_graph.graph_builder.GraphBuilder.join"
```

[PyPI · 1.107.12 · 2026-12-09](https://pypi.org/project/pydantic-graph/1.107.12/#files) · [PyPI · 2.81.0 · 2026-12-11](https://pypi.org/project/pydantic-graph/2.81.0/#files)

## A regression check for your project

Take a working 1.107.12 call to `join` and repeat it on 2.81.0 with the same arguments. Then pass `takes_ctx` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.81.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

`pydantic_graph.graph_builder.GraphBuilder.join` gained `takes_ctx` with a default in 2.81.0. I would first replay the call used in 1.107.12, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `join` use when you omit `takes_ctx` in 2.81.0? Which observable result would you compare with 1.107.12?
