---
title: "together 2.2.0 · EvalsResource.list drops the named parameter user_id"
description: "From together 2.1.1 to 2.2.0, EvalsResource.list drops user_id from its explicit parameter list. The signature dropped a name. Did the wrapper get the memo?"
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/together/2.2.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "together 2.1.1 → 2.2.0，EvalsResource.list 不再显式列出 user_id。签名划掉一个名字，包装层收到消息了吗？"
updatedDate: 2026-12-12
---

## Comparing 2.1.1 with 2.2.0

Compare the signature of `together.resources.evals.EvalsResource.list` in 2.1.1 and 2.2.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `user_id`

## Inspect both wheels

The comparison uses `together-2.1.1-py3-none-any.whl` and `together-2.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "together-2.1.1-py3-none-any.whl" "together.resources.evals.EvalsResource.list"
python inspect_ai_wheel.py "together-2.2.0-py3-none-any.whl" "together.resources.evals.EvalsResource.list"
```

[PyPI · 2.1.1 · 2026-02-12](https://pypi.org/project/together/2.1.1/#files) · [PyPI · 2.2.0 · 2026-02-19](https://pypi.org/project/together/2.2.0/#files)

## A regression check for your project

Search your call sites for `user_id`. Trace one value through the wrapper down to `list`. Test the call with the same input on 2.1.1 and 2.2.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-02/)

## Reflections

For `together 2.2.0`, I would search configuration dictionaries for `user_id`. The signature of `together.resources.evals.EvalsResource.list` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `user_id` go when you replay a call to `list` against 2.2.0? Check the wrapper as well as the function signature.
