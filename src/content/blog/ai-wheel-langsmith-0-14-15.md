---
title: "langsmith 0.14.15 · SandboxesResource.list_usage_costs adds the named parameter include_daily"
description: "Comparing the 0.14.14 and 0.14.15 Python distributions reveals a change to SandboxesResource.list_usage_costs. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/langsmith/0.14.15/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langsmith 的 0.14.14 和 0.14.15 两份 Python 发行文件，SandboxesResource.list_usage_costs 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.14.14 with 0.14.15

Compare the signature of `langsmith.resources.sandboxes.sandboxes.SandboxesResource.list_usage_costs` in 0.14.14 and 0.14.15. Start with the arguments your application passes by name.

- New named parameters · `include_daily`

## Inspect both wheels

The comparison uses `langsmith-0.14.14-py3-none-any.whl` and `langsmith-0.14.15-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langsmith-0.14.14-py3-none-any.whl" "langsmith.resources.sandboxes.sandboxes.SandboxesResource.list_usage_costs"
python inspect_ai_wheel.py "langsmith-0.14.15-py3-none-any.whl" "langsmith.resources.sandboxes.sandboxes.SandboxesResource.list_usage_costs"
```

[PyPI · 0.14.14 · 2026-10-27](https://pypi.org/project/langsmith/0.14.14/#files) · [PyPI · 0.14.15 · 2026-10-29](https://pypi.org/project/langsmith/0.14.15/#files)

## A regression check for your project

Take a working 0.14.14 call to `list_usage_costs` and repeat it on 0.14.15 with the same arguments. Then pass `include_daily` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.14.15.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `include_daily` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `list_usage_costs` use when you omit `include_daily` in 0.14.15? Which observable result would you compare with 0.14.14?
