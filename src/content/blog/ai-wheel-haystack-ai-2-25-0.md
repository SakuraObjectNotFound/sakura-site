---
title: "haystack-ai 2.25.0 · Agent.run adds the named parameter user_prompt"
description: "haystack-ai 2.25.0 adds user_prompt to the named parameters of Agent.run compared with 2.24.1. Overlay both signatures and this name pops out."
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/haystack-ai/2.25.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "haystack-ai 2.24.1 → 2.25.0，Agent.run 新增显式参数 user_prompt。把两版签名叠在一起，这个名字就冒出来了。"
updatedDate: 2026-12-12
---

## Comparing 2.24.1 with 2.25.0

Compare the signature of `haystack.components.agents.agent.Agent.run` in 2.24.1 and 2.25.0. Start with the arguments your application passes by name.

- New named parameters · `user_prompt`
- Names formerly required in the definition · `messages`

## Inspect both wheels

The comparison uses `haystack_ai-2.24.1-py3-none-any.whl` and `haystack_ai-2.25.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "haystack_ai-2.24.1-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
python inspect_ai_wheel.py "haystack_ai-2.25.0-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
```

[PyPI · 2.24.1 · 2026-02-12](https://pypi.org/project/haystack-ai/2.24.1/#files) · [PyPI · 2.25.0 · 2026-02-26](https://pypi.org/project/haystack-ai/2.25.0/#files)

## A regression check for your project

Take a working 2.24.1 call to `run` and repeat it on 2.25.0 with the same arguments. Then pass `user_prompt` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.25.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

`haystack.components.agents.agent.Agent.run` still accepts `messages` in 2.25.0, but callers can now omit it. I would replay the value used with 2.24.1 before dropping the argument to see what the default actually changes.

## A question to consider

What value does `run` use when you omit `user_prompt` in 2.25.0? Which observable result would you compare with 2.24.1?
