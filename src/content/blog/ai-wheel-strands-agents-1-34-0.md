---
title: "strands-agents 1.34.0 · streaming.stream_messages adds the named parameter model_state"
description: "streaming.stream_messages names model_state explicitly in strands-agents 1.34.0. The 1.33.0 signature leaves it off the list. A quick code review puzzle. Which entry just got a name tag?"
pubDate: 2026-04-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-31", "source": "https://pypi.org/project/strands-agents/1.34.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "streaming.stream_messages 在 strands-agents 1.34.0 明列了 model_state，1.33.0 的签名没列这一项。代码评审里的一道眼力题，哪一项刚有了名牌？"
updatedDate: 2026-12-12
---

## Comparing 1.33.0 with 1.34.0

Compare the signature of `strands.event_loop.streaming.stream_messages` in 1.33.0 and 1.34.0. Start with the arguments your application passes by name.

- New named parameters · `model_state`

## Inspect both wheels

The comparison uses `strands_agents-1.33.0-py3-none-any.whl` and `strands_agents-1.34.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "strands_agents-1.33.0-py3-none-any.whl" "strands.event_loop.streaming.stream_messages"
python inspect_ai_wheel.py "strands_agents-1.34.0-py3-none-any.whl" "strands.event_loop.streaming.stream_messages"
```

[PyPI · 1.33.0 · 2026-03-24](https://pypi.org/project/strands-agents/1.33.0/#files) · [PyPI · 1.34.0 · 2026-03-31](https://pypi.org/project/strands-agents/1.34.0/#files)

## A regression check for your project

Take a working 1.33.0 call to `stream_messages` and repeat it on 1.34.0 with the same arguments. Then pass `model_state` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.34.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

`strands.event_loop.streaming.stream_messages` gained `model_state` with a default in 1.34.0. I would first replay the call used in 1.33.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `stream_messages` use when you omit `model_state` in 1.34.0? Which observable result would you compare with 1.33.0?
