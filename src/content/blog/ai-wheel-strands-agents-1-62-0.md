---
title: "strands-agents 1.62.0 · streaming.stream_messages adds the named parameter structured_output_model"
description: "streaming.stream_messages names structured_output_model explicitly in strands-agents 1.62.0. The 1.61.1 signature leaves it off the list. Before copying the new example, ask the old wheel if it knows the name."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/strands-agents/1.62.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "streaming.stream_messages 在 strands-agents 1.62.0 明列了 structured_output_model，1.61.1 的签名没列这一项。复制新版示例之前，先问问旧包认不认这个名字。"
updatedDate: 2026-12-12
---

## Comparing 1.61.1 with 1.62.0

Compare the signature of `strands.event_loop.streaming.stream_messages` in 1.61.1 and 1.62.0. Start with the arguments your application passes by name.

- New named parameters · `structured_output_model`

## Inspect both wheels

The comparison uses `strands_agents-1.61.1-py3-none-any.whl` and `strands_agents-1.62.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "strands_agents-1.61.1-py3-none-any.whl" "strands.event_loop.streaming.stream_messages"
python inspect_ai_wheel.py "strands_agents-1.62.0-py3-none-any.whl" "strands.event_loop.streaming.stream_messages"
```

[PyPI · 1.61.1 · 2026-10-15](https://pypi.org/project/strands-agents/1.61.1/#files) · [PyPI · 1.62.0 · 2026-10-21](https://pypi.org/project/strands-agents/1.62.0/#files)

## A regression check for your project

Take a working 1.61.1 call to `stream_messages` and repeat it on 1.62.0 with the same arguments. Then pass `structured_output_model` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.62.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

`strands.event_loop.streaming.stream_messages` gained `structured_output_model` with a default in 1.62.0. I would first replay the call used in 1.61.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `stream_messages` use when you omit `structured_output_model` in 1.62.0? Which observable result would you compare with 1.61.1?
