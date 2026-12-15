---
title: "crewai 1.14.1 · handlers.is_call_handler_safe adds the named parameter state"
description: "Before copying the new example, ask the old wheel if it knows the name. Compare handlers.is_call_handler_safe in crewai 1.13.0 and 1.14.1. The newer signature names state explicitly."
pubDate: 2026-04-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-08", "source": "https://pypi.org/project/crewai/1.14.1/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "复制新版示例之前，先问问旧包认不认这个名字。从 crewai 1.13.0 升到 1.14.1，state 出现在 handlers.is_call_handler_safe 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 1.13.0 with 1.14.1

Compare the signature of `crewai.events.utils.handlers.is_call_handler_safe` in 1.13.0 and 1.14.1. Start with the arguments your application passes by name.

- New named parameters · `state`

## Inspect both wheels

The comparison uses `crewai-1.13.0-py3-none-any.whl` and `crewai-1.14.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "crewai-1.13.0-py3-none-any.whl" "crewai.events.utils.handlers.is_call_handler_safe"
python inspect_ai_wheel.py "crewai-1.14.1-py3-none-any.whl" "crewai.events.utils.handlers.is_call_handler_safe"
```

[PyPI · 1.13.0 · 2026-04-02](https://pypi.org/project/crewai/1.13.0/#files) · [PyPI · 1.14.1 · 2026-04-08](https://pypi.org/project/crewai/1.14.1/#files)

## A regression check for your project

Take a working 1.13.0 call to `is_call_handler_safe` and repeat it on 1.14.1 with the same arguments. Then pass `state` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.14.1.

[This month in AI](/ai/month/2026-04/)

## Reflections

`crewai.events.utils.handlers.is_call_handler_safe` gained `state` with a default in 1.14.1. I would first replay the call used in 1.13.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `is_call_handler_safe` use when you omit `state` in 1.14.1? Which observable result would you compare with 1.13.0?
