---
title: "agno 3.3.0 · CompanyManager.list_tasks adds the named parameter goal_id"
description: "Comparing the 3.2.1 and 3.3.0 Python distributions reveals a change to CompanyManager.list_tasks. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-02", "source": "https://pypi.org/project/agno/3.3.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 agno 的 3.2.1 和 3.3.0 两份 Python 发行文件，CompanyManager.list_tasks 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.2.1 with 3.3.0

Compare the signature of `agno.company.manager.CompanyManager.list_tasks` in 3.2.1 and 3.3.0. Start with the arguments your application passes by name.

- New named parameters · `goal_id`, `has_goal`
- Names found only in the earlier definition · `product_id`

## Inspect both wheels

The comparison uses `agno-3.2.1-py3-none-any.whl` and `agno-3.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "agno-3.2.1-py3-none-any.whl" "agno.company.manager.CompanyManager.list_tasks"
python inspect_ai_wheel.py "agno-3.3.0-py3-none-any.whl" "agno.company.manager.CompanyManager.list_tasks"
```

[PyPI · 3.2.1 · 2026-11-17](https://pypi.org/project/agno/3.2.1/#files) · [PyPI · 3.3.0 · 2026-12-02](https://pypi.org/project/agno/3.3.0/#files)

## A regression check for your project

Search your call sites for `product_id`. Trace one value through the wrapper down to `list_tasks`. Test the call with the same input on 3.2.1 and 3.3.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `goal_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `product_id` go when you replay a call to `list_tasks` against 3.3.0? Check the wrapper as well as the function signature.
