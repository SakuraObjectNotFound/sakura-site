---
title: "langchain-core 1.4.0 · utils.convert_to_openai_messages adds the named parameter pass_through_unknown_blocks"
description: "Start this round of spot the difference inside the parentheses. utils.convert_to_openai_messages names pass_through_unknown_blocks explicitly in langchain-core 1.4.0. The 0.3.86 signature leaves it off the list."
pubDate: 2026-05-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-11", "source": "https://pypi.org/project/langchain-core/1.4.0/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "这次找不同，从括号里开始。utils.convert_to_openai_messages 在 langchain-core 1.4.0 明列了 pass_through_unknown_blocks，0.3.86 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.3.86 with 1.4.0

Compare the signature of `langchain_core.messages.utils.convert_to_openai_messages` in 0.3.86 and 1.4.0. Start with the arguments your application passes by name.

- New named parameters · `pass_through_unknown_blocks`

## Inspect both wheels

The comparison uses `langchain_core-0.3.86-py3-none-any.whl` and `langchain_core-1.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_core-0.3.86-py3-none-any.whl" "langchain_core.messages.utils.convert_to_openai_messages"
python inspect_ai_wheel.py "langchain_core-1.4.0-py3-none-any.whl" "langchain_core.messages.utils.convert_to_openai_messages"
```

[PyPI · 0.3.86 · 2026-05-07](https://pypi.org/project/langchain-core/0.3.86/#files) · [PyPI · 1.4.0 · 2026-05-11](https://pypi.org/project/langchain-core/1.4.0/#files)

## A regression check for your project

Take a working 0.3.86 call to `convert_to_openai_messages` and repeat it on 1.4.0 with the same arguments. Then pass `pass_through_unknown_blocks` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.4.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

`langchain_core.messages.utils.convert_to_openai_messages` gained `pass_through_unknown_blocks` with a default in 1.4.0. I would first replay the call used in 0.3.86, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `convert_to_openai_messages` use when you omit `pass_through_unknown_blocks` in 1.4.0? Which observable result would you compare with 0.3.86?
