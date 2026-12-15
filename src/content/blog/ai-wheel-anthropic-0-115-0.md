---
title: "anthropic 0.115.0 · Events.stream adds the named parameter event_deltas"
description: "Zoom past the package name and into the signature to spot this one. Compare Events.stream in anthropic 0.114.0 and 0.115.0. The newer signature names event_deltas explicitly."
pubDate: 2026-07-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-30", "source": "https://pypi.org/project/anthropic/0.115.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "只看包名看不出这点变化，放大到函数签名试试。从 anthropic 0.114.0 升到 0.115.0，event_deltas 出现在 Events.stream 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.114.0 with 0.115.0

Compare the signature of `anthropic.resources.beta.sessions.events.Events.stream` in 0.114.0 and 0.115.0. Start with the arguments your application passes by name.

- New named parameters · `event_deltas`

## Inspect both wheels

The comparison uses `anthropic-0.114.0-py3-none-any.whl` and `anthropic-0.115.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "anthropic-0.114.0-py3-none-any.whl" "anthropic.resources.beta.sessions.events.Events.stream"
python inspect_ai_wheel.py "anthropic-0.115.0-py3-none-any.whl" "anthropic.resources.beta.sessions.events.Events.stream"
```

[PyPI · 0.114.0 · 2026-06-30](https://pypi.org/project/anthropic/0.114.0/#files) · [PyPI · 0.115.0 · 2026-06-30](https://pypi.org/project/anthropic/0.115.0/#files)

## A regression check for your project

Take a working 0.114.0 call to `stream` and repeat it on 0.115.0 with the same arguments. Then pass `event_deltas` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.115.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

`anthropic.resources.beta.sessions.events.Events.stream` gained `event_deltas` with a default in 0.115.0. I would first replay the call used in 0.114.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `stream` use when you omit `event_deltas` in 0.115.0? Which observable result would you compare with 0.114.0?
