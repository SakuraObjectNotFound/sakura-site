---
title: "langgraph 1.1.0 · Pregel.stream adds the named parameter version"
description: "It’s on the nameplate now. Did your old code ever pass it? Compare Pregel.stream in langgraph 1.0.10 and 1.1.0. The newer signature names version explicitly."
pubDate: 2026-03-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-10", "source": "https://pypi.org/project/langgraph/1.1.0/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "新版把名字写在明处了，旧代码传过它吗？从 langgraph 1.0.10 升到 1.1.0，version 出现在 Pregel.stream 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 1.0.10 with 1.1.0

Compare the signature of `langgraph.pregel.main.Pregel.stream` in 1.0.10 and 1.1.0. Start with the arguments your application passes by name.

- New named parameters · `version`

## Inspect both wheels

The comparison uses `langgraph-1.0.10-py3-none-any.whl` and `langgraph-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph-1.0.10-py3-none-any.whl" "langgraph.pregel.main.Pregel.stream"
python inspect_ai_wheel.py "langgraph-1.1.0-py3-none-any.whl" "langgraph.pregel.main.Pregel.stream"
```

[PyPI · 1.0.10 · 2026-02-27](https://pypi.org/project/langgraph/1.0.10/#files) · [PyPI · 1.1.0 · 2026-03-10](https://pypi.org/project/langgraph/1.1.0/#files)

## A regression check for your project

Take a working 1.0.10 call to `stream` and repeat it on 1.1.0 with the same arguments. Then pass `version` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.1.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

`langgraph.pregel.main.Pregel.stream` gained `version` with a default in 1.1.0. I would first replay the call used in 1.0.10, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `stream` use when you omit `version` in 1.1.0? Which observable result would you compare with 1.0.10?
