---
title: "together 3.0.0 · EndpointsResource.retrieve adds the named parameter id"
description: "Comparing the 2.42.0 and 3.0.0 Python distributions reveals a change to EndpointsResource.retrieve. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-22", "source": "https://pypi.org/project/together/3.0.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 together 的 2.42.0 和 3.0.0 两份 Python 发行文件，EndpointsResource.retrieve 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.42.0 with 3.0.0

Compare the signature of `together.resources.endpoints.endpoints.EndpointsResource.retrieve` in 2.42.0 and 3.0.0. Start with the arguments your application passes by name.

- New named parameters · `id`, `project_id`
- Names found only in the earlier definition · `endpoint_id`
- New names without a default · `id`
- Names formerly required in the definition · `endpoint_id`

## Inspect both wheels

The comparison uses `together-2.42.0-py3-none-any.whl` and `together-3.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "together-2.42.0-py3-none-any.whl" "together.resources.endpoints.endpoints.EndpointsResource.retrieve"
python inspect_ai_wheel.py "together-3.0.0-py3-none-any.whl" "together.resources.endpoints.endpoints.EndpointsResource.retrieve"
```

[PyPI · 2.42.0 · 2026-10-18](https://pypi.org/project/together/2.42.0/#files) · [PyPI · 3.0.0 · 2026-10-22](https://pypi.org/project/together/3.0.0/#files)

## A regression check for your project

Find a call to `retrieve` in your tests that worked with 2.42.0. Bind its arguments against the 3.0.0 signature. Record where `id` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `id`? What should happen if it reaches `retrieve` without that value?
