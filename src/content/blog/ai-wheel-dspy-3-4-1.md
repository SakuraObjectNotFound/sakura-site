---
title: "dspy 3.4.1 · TwoStepAdapter.format_user_message_content adds the named parameter main_request"
description: "Pairing old code with new docs? Circle this name. TwoStepAdapter.format_user_message_content names main_request explicitly in dspy 3.4.1. The 3.4.0 signature leaves it off the list."
pubDate: 2026-10-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-12", "source": "https://pypi.org/project/dspy/3.4.1/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "老版本和新文档同桌时，这个名字值得圈出来。TwoStepAdapter.format_user_message_content 在 dspy 3.4.1 明列了 main_request，3.4.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 3.4.0 with 3.4.1

Compare the signature of `dspy.adapters.two_step_adapter.TwoStepAdapter.format_user_message_content` in 3.4.0 and 3.4.1. Start with the arguments your application passes by name.

- New named parameters · `main_request`

## Inspect both wheels

The comparison uses `dspy-3.4.0-py3-none-any.whl` and `dspy-3.4.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dspy-3.4.0-py3-none-any.whl" "dspy.adapters.two_step_adapter.TwoStepAdapter.format_user_message_content"
python inspect_ai_wheel.py "dspy-3.4.1-py3-none-any.whl" "dspy.adapters.two_step_adapter.TwoStepAdapter.format_user_message_content"
```

[PyPI · 3.4.0 · 2026-09-25](https://pypi.org/project/dspy/3.4.0/#files) · [PyPI · 3.4.1 · 2026-10-12](https://pypi.org/project/dspy/3.4.1/#files)

## A regression check for your project

Take a working 3.4.0 call to `format_user_message_content` and repeat it on 3.4.1 with the same arguments. Then pass `main_request` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.4.1.

[This month in AI](/ai/month/2026-10/)

## Reflections

`dspy.adapters.two_step_adapter.TwoStepAdapter.format_user_message_content` gained `main_request` with a default in 3.4.1. I would first replay the call used in 3.4.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `format_user_message_content` use when you omit `main_request` in 3.4.1? Which observable result would you compare with 3.4.0?
