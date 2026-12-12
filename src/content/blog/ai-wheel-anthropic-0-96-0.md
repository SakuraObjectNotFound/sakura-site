---
title: "anthropic 0.96.0 · Messages.parse adds the named parameter user_profile_id"
description: "Comparing the 0.95.0 and 0.96.0 Python distributions reveals a change to Messages.parse. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-16", "source": "https://pypi.org/project/anthropic/0.96.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 anthropic 的 0.95.0 和 0.96.0 两份 Python 发行文件，Messages.parse 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.95.0 with 0.96.0

Compare the signature of `anthropic.resources.beta.messages.messages.Messages.parse` in 0.95.0 and 0.96.0. Start with the arguments your application passes by name.

- New named parameters · `user_profile_id`

## Inspect both wheels

The comparison uses `anthropic-0.95.0-py3-none-any.whl` and `anthropic-0.96.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "anthropic-0.95.0-py3-none-any.whl" "anthropic.resources.beta.messages.messages.Messages.parse"
python inspect_ai_wheel.py "anthropic-0.96.0-py3-none-any.whl" "anthropic.resources.beta.messages.messages.Messages.parse"
```

[PyPI · 0.95.0 · 2026-04-14](https://pypi.org/project/anthropic/0.95.0/#files) · [PyPI · 0.96.0 · 2026-04-16](https://pypi.org/project/anthropic/0.96.0/#files)

## A regression check for your project

Take a working 0.95.0 call to `parse` and repeat it on 0.96.0 with the same arguments. Then pass `user_profile_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.96.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `user_profile_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `parse` use when you omit `user_profile_id` in 0.96.0? Which observable result would you compare with 0.95.0?
