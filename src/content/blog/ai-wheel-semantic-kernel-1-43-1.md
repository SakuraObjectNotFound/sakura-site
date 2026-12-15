---
title: "semantic-kernel 1.43.1 · AgentThreadActions.invoke_stream adds the named parameter function_choice_behavior"
description: "A new name in the signature. Check the small print before filling it in. Compare AgentThreadActions.invoke_stream in semantic-kernel 1.43.0 and 1.43.1. The newer signature names function_choice_behavior explicitly."
pubDate: 2026-06-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-17", "source": "https://pypi.org/project/semantic-kernel/1.43.1/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "签名多了位来客，先别急着给它填值。从 semantic-kernel 1.43.0 升到 1.43.1，function_choice_behavior 出现在 AgentThreadActions.invoke_stream 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 1.43.0 with 1.43.1

Compare the signature of `semantic_kernel.agents.azure_ai.agent_thread_actions.AgentThreadActions.invoke_stream` in 1.43.0 and 1.43.1. Start with the arguments your application passes by name.

- New named parameters · `function_choice_behavior`

## Inspect both wheels

The comparison uses `semantic_kernel-1.43.0-py3-none-any.whl` and `semantic_kernel-1.43.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.43.0-py3-none-any.whl" "semantic_kernel.agents.azure_ai.agent_thread_actions.AgentThreadActions.invoke_stream"
python inspect_ai_wheel.py "semantic_kernel-1.43.1-py3-none-any.whl" "semantic_kernel.agents.azure_ai.agent_thread_actions.AgentThreadActions.invoke_stream"
```

[PyPI · 1.43.0 · 2026-06-03](https://pypi.org/project/semantic-kernel/1.43.0/#files) · [PyPI · 1.43.1 · 2026-06-17](https://pypi.org/project/semantic-kernel/1.43.1/#files)

## A regression check for your project

Take a working 1.43.0 call to `invoke_stream` and repeat it on 1.43.1 with the same arguments. Then pass `function_choice_behavior` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.43.1.

[This month in AI](/ai/month/2026-06/)

## Reflections

`semantic_kernel.agents.azure_ai.agent_thread_actions.AgentThreadActions.invoke_stream` gained `function_choice_behavior` with a default in 1.43.1. I would first replay the call used in 1.43.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `invoke_stream` use when you omit `function_choice_behavior` in 1.43.1? Which observable result would you compare with 1.43.0?
