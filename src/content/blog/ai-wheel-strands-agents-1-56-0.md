---
title: "strands-agents 1.56.0 · streaming.stream_messages adds the named parameter agent_metadata"
description: "Another named slot. Does your call actually need to fill it? Compare streaming.stream_messages in strands-agents 1.55.1 and 1.56.0. The newer signature names agent_metadata explicitly."
pubDate: 2026-09-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-15", "source": "https://pypi.org/project/strands-agents/1.56.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？从 strands-agents 1.55.1 升到 1.56.0，agent_metadata 出现在 streaming.stream_messages 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 1.55.1 with 1.56.0

Compare the signature of `strands.event_loop.streaming.stream_messages` in 1.55.1 and 1.56.0. Start with the arguments your application passes by name.

- New named parameters · `agent_metadata`

## Inspect both wheels

The comparison uses `strands_agents-1.55.1-py3-none-any.whl` and `strands_agents-1.56.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "strands_agents-1.55.1-py3-none-any.whl" "strands.event_loop.streaming.stream_messages"
python inspect_ai_wheel.py "strands_agents-1.56.0-py3-none-any.whl" "strands.event_loop.streaming.stream_messages"
```

[PyPI · 1.55.1 · 2026-09-09](https://pypi.org/project/strands-agents/1.55.1/#files) · [PyPI · 1.56.0 · 2026-09-15](https://pypi.org/project/strands-agents/1.56.0/#files)

## A regression check for your project

Take a working 1.55.1 call to `stream_messages` and repeat it on 1.56.0 with the same arguments. Then pass `agent_metadata` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.56.0.

[This month in AI](/ai/month/2026-09/)

## Reflections

`strands.event_loop.streaming.stream_messages` gained `agent_metadata` with a default in 1.56.0. I would first replay the call used in 1.55.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `stream_messages` use when you omit `agent_metadata` in 1.56.0? Which observable result would you compare with 1.55.1?
