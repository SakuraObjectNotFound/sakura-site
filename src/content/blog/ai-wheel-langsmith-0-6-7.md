---
title: "langsmith 0.6.7 · Client.create_feedback adds the named parameter session_id"
description: "Client.create_feedback names session_id explicitly in langsmith 0.6.7. The 0.6.6 signature leaves it off the list. Before copying the new example, ask the old wheel if it knows the name."
pubDate: 2026-02-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-31", "source": "https://pypi.org/project/langsmith/0.6.7/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "Client.create_feedback 在 langsmith 0.6.7 明列了 session_id，0.6.6 的签名没列这一项。复制新版示例之前，先问问旧包认不认这个名字。"
updatedDate: 2026-12-12
---

## Comparing 0.6.6 with 0.6.7

Compare the signature of `langsmith.client.Client.create_feedback` in 0.6.6 and 0.6.7. Start with the arguments your application passes by name.

- New named parameters · `session_id`, `start_time`

## Inspect both wheels

The comparison uses `langsmith-0.6.6-py3-none-any.whl` and `langsmith-0.6.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langsmith-0.6.6-py3-none-any.whl" "langsmith.client.Client.create_feedback"
python inspect_ai_wheel.py "langsmith-0.6.7-py3-none-any.whl" "langsmith.client.Client.create_feedback"
```

[PyPI · 0.6.6 · 2026-01-27](https://pypi.org/project/langsmith/0.6.6/#files) · [PyPI · 0.6.7 · 2026-01-31](https://pypi.org/project/langsmith/0.6.7/#files)

## A regression check for your project

Take a working 0.6.6 call to `create_feedback` and repeat it on 0.6.7 with the same arguments. Then pass `session_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.6.7.

[This month in AI](/ai/month/2026-01/)

## Reflections

`langsmith.client.Client.create_feedback` gained `session_id` with a default in 0.6.7. I would first replay the call used in 0.6.6, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `langsmith.client.Client.create_feedback`? What test would tell you whether it still controls `session_id` after the move from 0.6.6 to 0.6.7?
