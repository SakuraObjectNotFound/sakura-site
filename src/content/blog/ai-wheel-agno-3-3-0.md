---
title: "agno 3.3.0 · CompanyManager.list_tasks adds the named parameter goal_id"
description: "Another named slot. Does your call actually need to fill it? Compare CompanyManager.list_tasks in agno 3.2.1 and 3.3.0. The newer signature names goal_id explicitly."
pubDate: 2026-12-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-02", "source": "https://pypi.org/project/agno/3.3.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？从 agno 3.2.1 升到 3.3.0，goal_id 出现在 CompanyManager.list_tasks 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 3.2.1 with 3.3.0

Compare the signature of `agno.company.manager.CompanyManager.list_tasks` in 3.2.1 and 3.3.0. Start with the arguments your application passes by name.

- New named parameters · `goal_id`, `has_goal`
- Names found only in the earlier definition · `product_id`

## Inspect both wheels

The comparison uses `agno-3.2.1-py3-none-any.whl` and `agno-3.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "agno-3.2.1-py3-none-any.whl" "agno.company.manager.CompanyManager.list_tasks"
python inspect_ai_wheel.py "agno-3.3.0-py3-none-any.whl" "agno.company.manager.CompanyManager.list_tasks"
```

[PyPI · 3.2.1 · 2026-11-17](https://pypi.org/project/agno/3.2.1/#files) · [PyPI · 3.3.0 · 2026-12-02](https://pypi.org/project/agno/3.3.0/#files)

## A regression check for your project

Search your call sites for `product_id`. Trace one value through the wrapper down to `list_tasks`. Test the call with the same input on 3.2.1 and 3.3.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-12/)

## Reflections

For `agno 3.3.0`, I would search configuration dictionaries for `product_id`. The signature of `agno.company.manager.CompanyManager.list_tasks` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `agno.company.manager.CompanyManager.list_tasks`? What test would tell you whether it still controls `product_id` after the move from 3.2.1 to 3.3.0?
