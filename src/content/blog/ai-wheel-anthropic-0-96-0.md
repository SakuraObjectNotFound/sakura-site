---
title: "anthropic 0.96.0 · Messages.parse adds the named parameter user_profile_id"
description: "A quick code review puzzle. Which entry just got a name tag? Messages.parse names user_profile_id explicitly in anthropic 0.96.0. The 0.95.0 signature leaves it off the list."
pubDate: 2026-04-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-16", "source": "https://pypi.org/project/anthropic/0.96.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "代码评审里的一道眼力题，哪一项刚有了名牌？Messages.parse 在 anthropic 0.96.0 明列了 user_profile_id，0.95.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.95.0 with 0.96.0

Compare the signature of `anthropic.resources.beta.messages.messages.Messages.parse` in 0.95.0 and 0.96.0. Start with the arguments your application passes by name.

- New named parameters · `user_profile_id`

## Inspect both wheels

The comparison uses `anthropic-0.95.0-py3-none-any.whl` and `anthropic-0.96.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "anthropic-0.95.0-py3-none-any.whl" "anthropic.resources.beta.messages.messages.Messages.parse"
python inspect_ai_wheel.py "anthropic-0.96.0-py3-none-any.whl" "anthropic.resources.beta.messages.messages.Messages.parse"
```

[PyPI · 0.95.0 · 2026-04-14](https://pypi.org/project/anthropic/0.95.0/#files) · [PyPI · 0.96.0 · 2026-04-16](https://pypi.org/project/anthropic/0.96.0/#files)

## A regression check for your project

Take a working 0.95.0 call to `parse` and repeat it on 0.96.0 with the same arguments. Then pass `user_profile_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.96.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

`anthropic.resources.beta.messages.messages.Messages.parse` gained `user_profile_id` with a default in 0.96.0. I would first replay the call used in 0.95.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `parse` use when you omit `user_profile_id` in 0.96.0? Which observable result would you compare with 0.95.0?
