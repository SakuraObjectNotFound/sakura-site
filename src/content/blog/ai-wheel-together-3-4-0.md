---
title: "together 3.4.0 · JigResource.deploy adds the named parameter model_name"
description: "Comparing the 3.3.0 and 3.4.0 Python distributions reveals a change to JigResource.deploy. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://pypi.org/project/together/3.4.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 together 的 3.3.0 和 3.4.0 两份 Python 发行文件，JigResource.deploy 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.3.0 with 3.4.0

Compare the signature of `together.resources.beta.jig.jig.JigResource.deploy` in 3.3.0 and 3.4.0. Start with the arguments your application passes by name.

- New named parameters · `model_name`, `traffic_weight`

## Inspect both wheels

The comparison uses `together-3.3.0-py3-none-any.whl` and `together-3.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "together-3.3.0-py3-none-any.whl" "together.resources.beta.jig.jig.JigResource.deploy"
python inspect_ai_wheel.py "together-3.4.0-py3-none-any.whl" "together.resources.beta.jig.jig.JigResource.deploy"
```

[PyPI · 3.3.0 · 2026-11-19](https://pypi.org/project/together/3.3.0/#files) · [PyPI · 3.4.0 · 2026-11-24](https://pypi.org/project/together/3.4.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `model_name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `deploy` use when you omit `model_name` in 3.4.0? Which observable result would you compare with 3.3.0?
