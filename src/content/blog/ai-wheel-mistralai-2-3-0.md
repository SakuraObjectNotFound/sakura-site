---
title: "mistralai 2.3.0 · security.get_security adds the named parameter allowed_fields"
description: "Comparing the 2.2.0 and 2.3.0 Python distributions reveals a change to security.get_security. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-03", "source": "https://pypi.org/project/mistralai/2.3.0/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 mistralai 的 2.2.0 和 2.3.0 两份 Python 发行文件，security.get_security 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.2.0 with 2.3.0

Compare the signature of `mistralai.client.utils.security.get_security` in 2.2.0 and 2.3.0. Start with the arguments your application passes by name.

- New named parameters · `allowed_fields`

## Inspect both wheels

The comparison uses `mistralai-2.2.0-py3-none-any.whl` and `mistralai-2.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mistralai-2.2.0-py3-none-any.whl" "mistralai.client.utils.security.get_security"
python inspect_ai_wheel.py "mistralai-2.3.0-py3-none-any.whl" "mistralai.client.utils.security.get_security"
```

[PyPI · 2.2.0 · 2026-03-31](https://pypi.org/project/mistralai/2.2.0/#files) · [PyPI · 2.3.0 · 2026-04-03](https://pypi.org/project/mistralai/2.3.0/#files)

## A regression check for your project

Take a working 2.2.0 call to `get_security` and repeat it on 2.3.0 with the same arguments. Then pass `allowed_fields` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.3.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `allowed_fields` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_security` use when you omit `allowed_fields` in 2.3.0? Which observable result would you compare with 2.2.0?
