---
title: "dashscope 2.0.3 · sdk.create_agent adds the named parameter oneshot"
description: "Calling by name? Check your address book. sdk.create_agent names oneshot explicitly in dashscope 2.0.3. The 2.0.2 signature leaves it off the list."
pubDate: 2026-10-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-30", "source": "https://pypi.org/project/dashscope/2.0.3/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "按名字传参的朋友，请核对一下通讯录。sdk.create_agent 在 dashscope 2.0.3 明列了 oneshot，2.0.2 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 2.0.2 with 2.0.3

Compare the signature of `dashscope.acli.sdk.create_agent` in 2.0.2 and 2.0.3. Start with the arguments your application passes by name.

- New named parameters · `oneshot`

## Inspect both wheels

The comparison uses `dashscope-2.0.2-py3-none-any.whl` and `dashscope-2.0.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dashscope-2.0.2-py3-none-any.whl" "dashscope.acli.sdk.create_agent"
python inspect_ai_wheel.py "dashscope-2.0.3-py3-none-any.whl" "dashscope.acli.sdk.create_agent"
```

[PyPI · 2.0.2 · 2026-10-27](https://pypi.org/project/dashscope/2.0.2/#files) · [PyPI · 2.0.3 · 2026-10-30](https://pypi.org/project/dashscope/2.0.3/#files)

## A regression check for your project

Take a working 2.0.2 call to `create_agent` and repeat it on 2.0.3 with the same arguments. Then pass `oneshot` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.0.3.

[This month in AI](/ai/month/2026-10/)

## Reflections

`dashscope.acli.sdk.create_agent` gained `oneshot` with a default in 2.0.3. I would first replay the call used in 2.0.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create_agent` use when you omit `oneshot` in 2.0.3? Which observable result would you compare with 2.0.2?
