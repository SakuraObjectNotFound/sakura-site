---
title: "llama-index-workflows 2.15.0 · state_store.deserialize_state_from_dict adds the named parameter state_type"
description: "state_store.deserialize_state_from_dict names state_type explicitly in llama-index-workflows 2.15.0. The 2.14.2 signature leaves it off the list. A quick code review puzzle. Which entry just got a name tag?"
pubDate: 2026-03-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-28", "source": "https://pypi.org/project/llama-index-workflows/2.15.0/#files", "publisher": "llama-index-workflows · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "state_store.deserialize_state_from_dict 在 llama-index-workflows 2.15.0 明列了 state_type，2.14.2 的签名没列这一项。代码评审里的一道眼力题，哪一项刚有了名牌？"
updatedDate: 2026-12-12
---

## Comparing 2.14.2 with 2.15.0

Compare the signature of `workflows.context.state_store.deserialize_state_from_dict` in 2.14.2 and 2.15.0. Start with the arguments your application passes by name.

- New named parameters · `state_type`

## Inspect both wheels

The comparison uses `llama_index_workflows-2.14.2-py3-none-any.whl` and `llama_index_workflows-2.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_workflows-2.14.2-py3-none-any.whl" "workflows.context.state_store.deserialize_state_from_dict"
python inspect_ai_wheel.py "llama_index_workflows-2.15.0-py3-none-any.whl" "workflows.context.state_store.deserialize_state_from_dict"
```

[PyPI · 2.14.2 · 2026-02-13](https://pypi.org/project/llama-index-workflows/2.14.2/#files) · [PyPI · 2.15.0 · 2026-02-28](https://pypi.org/project/llama-index-workflows/2.15.0/#files)

## A regression check for your project

Take a working 2.14.2 call to `deserialize_state_from_dict` and repeat it on 2.15.0 with the same arguments. Then pass `state_type` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.15.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

`workflows.context.state_store.deserialize_state_from_dict` gained `state_type` with a default in 2.15.0. I would first replay the call used in 2.14.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `deserialize_state_from_dict` use when you omit `state_type` in 2.15.0? Which observable result would you compare with 2.14.2?
