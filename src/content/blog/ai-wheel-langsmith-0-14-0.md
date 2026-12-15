---
title: "langsmith 0.14.0 · run_helpers.ensure_traceable adds the named parameter agent_id"
description: "Compare run_helpers.ensure_traceable in langsmith 0.13.0 and 0.14.0. The newer signature names agent_id explicitly. Another named slot. Does your call actually need to fill it?"
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://pypi.org/project/langsmith/0.14.0/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "从 langsmith 0.13.0 升到 0.14.0，agent_id 出现在 run_helpers.ensure_traceable 的显式形参里。签名变长了一点，调用时要不要多写一项？"
updatedDate: 2026-12-12
---

## Comparing 0.13.0 with 0.14.0

Compare the signature of `langsmith.run_helpers.ensure_traceable` in 0.13.0 and 0.14.0. Start with the arguments your application passes by name.

- New named parameters · `agent_id`, `agent_environment`

## Inspect both wheels

The comparison uses `langsmith-0.13.0-py3-none-any.whl` and `langsmith-0.14.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langsmith-0.13.0-py3-none-any.whl" "langsmith.run_helpers.ensure_traceable"
python inspect_ai_wheel.py "langsmith-0.14.0-py3-none-any.whl" "langsmith.run_helpers.ensure_traceable"
```

[PyPI · 0.13.0 · 2026-09-18](https://pypi.org/project/langsmith/0.13.0/#files) · [PyPI · 0.14.0 · 2026-09-21](https://pypi.org/project/langsmith/0.14.0/#files)

## A regression check for your project

Take a working 0.13.0 call to `ensure_traceable` and repeat it on 0.14.0 with the same arguments. Then pass `agent_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.14.0.

[This month in AI](/ai/month/2026-09/)

## Reflections

`langsmith.run_helpers.ensure_traceable` gained `agent_id` with a default in 0.14.0. I would first replay the call used in 0.13.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `langsmith.run_helpers.ensure_traceable`? What test would tell you whether it still controls `agent_id` after the move from 0.13.0 to 0.14.0?
