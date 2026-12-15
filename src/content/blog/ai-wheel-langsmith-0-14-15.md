---
title: "langsmith 0.14.15 · SandboxesResource.list_usage_costs adds the named parameter include_daily"
description: "langsmith 0.14.15 adds include_daily to the named parameters of SandboxesResource.list_usage_costs compared with 0.14.14. Start this round of spot the difference inside the parentheses."
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/langsmith/0.14.15/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "langsmith 0.14.14 → 0.14.15，SandboxesResource.list_usage_costs 新增显式参数 include_daily。这次找不同，从括号里开始。"
updatedDate: 2026-12-12
---

## Comparing 0.14.14 with 0.14.15

Compare the signature of `langsmith.resources.sandboxes.sandboxes.SandboxesResource.list_usage_costs` in 0.14.14 and 0.14.15. Start with the arguments your application passes by name.

- New named parameters · `include_daily`

## Inspect both wheels

The comparison uses `langsmith-0.14.14-py3-none-any.whl` and `langsmith-0.14.15-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langsmith-0.14.14-py3-none-any.whl" "langsmith.resources.sandboxes.sandboxes.SandboxesResource.list_usage_costs"
python inspect_ai_wheel.py "langsmith-0.14.15-py3-none-any.whl" "langsmith.resources.sandboxes.sandboxes.SandboxesResource.list_usage_costs"
```

[PyPI · 0.14.14 · 2026-10-27](https://pypi.org/project/langsmith/0.14.14/#files) · [PyPI · 0.14.15 · 2026-10-29](https://pypi.org/project/langsmith/0.14.15/#files)

## A regression check for your project

Take a working 0.14.14 call to `list_usage_costs` and repeat it on 0.14.15 with the same arguments. Then pass `include_daily` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.14.15.

[This month in AI](/ai/month/2026-10/)

## Reflections

`langsmith.resources.sandboxes.sandboxes.SandboxesResource.list_usage_costs` gained `include_daily` with a default in 0.14.15. I would first replay the call used in 0.14.14, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `list_usage_costs` use when you omit `include_daily` in 0.14.15? Which observable result would you compare with 0.14.14?
