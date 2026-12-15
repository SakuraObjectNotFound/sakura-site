---
title: "agno 2.5.0 · AgentOSClient.delete_session adds the named parameter user_id"
description: "Start this round of spot the difference inside the parentheses. Compare AgentOSClient.delete_session in agno 2.4.8 and 2.5.0. The newer signature names user_id explicitly."
pubDate: 2026-02-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-12", "source": "https://pypi.org/project/agno/2.5.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "这次找不同，从括号里开始。从 agno 2.4.8 升到 2.5.0，user_id 出现在 AgentOSClient.delete_session 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 2.4.8 with 2.5.0

Compare the signature of `agno.client.os.AgentOSClient.delete_session` in 2.4.8 and 2.5.0. Start with the arguments your application passes by name.

- New named parameters · `user_id`

## Inspect both wheels

The comparison uses `agno-2.4.8-py3-none-any.whl` and `agno-2.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "agno-2.4.8-py3-none-any.whl" "agno.client.os.AgentOSClient.delete_session"
python inspect_ai_wheel.py "agno-2.5.0-py3-none-any.whl" "agno.client.os.AgentOSClient.delete_session"
```

[PyPI · 2.4.8 · 2026-02-03](https://pypi.org/project/agno/2.4.8/#files) · [PyPI · 2.5.0 · 2026-02-12](https://pypi.org/project/agno/2.5.0/#files)

## A regression check for your project

Take a working 2.4.8 call to `delete_session` and repeat it on 2.5.0 with the same arguments. Then pass `user_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.5.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

`agno.client.os.AgentOSClient.delete_session` gained `user_id` with a default in 2.5.0. I would first replay the call used in 2.4.8, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `delete_session` use when you omit `user_id` in 2.5.0? Which observable result would you compare with 2.4.8?
