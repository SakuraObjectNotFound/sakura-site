---
title: "openai-agents 0.26.2 · model_retry.stream_response_with_retry adds the named parameter reported_usage"
description: "Overlay both signatures and this name pops out. Compare model_retry.stream_response_with_retry in openai-agents 0.26.1 and 0.26.2. The newer signature names reported_usage explicitly."
pubDate: 2026-12-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://pypi.org/project/openai-agents/0.26.2/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "把两版签名叠在一起，这个名字就冒出来了。从 openai-agents 0.26.1 升到 0.26.2，reported_usage 出现在 model_retry.stream_response_with_retry 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.26.1 with 0.26.2

Compare the signature of `agents.run_internal.model_retry.stream_response_with_retry` in 0.26.1 and 0.26.2. Start with the arguments your application passes by name.

- New named parameters · `reported_usage`

## Inspect both wheels

The comparison uses `openai_agents-0.26.1-py3-none-any.whl` and `openai_agents-0.26.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openai_agents-0.26.1-py3-none-any.whl" "agents.run_internal.model_retry.stream_response_with_retry"
python inspect_ai_wheel.py "openai_agents-0.26.2-py3-none-any.whl" "agents.run_internal.model_retry.stream_response_with_retry"
```

[PyPI · 0.26.1 · 2026-11-30](https://pypi.org/project/openai-agents/0.26.1/#files) · [PyPI · 0.26.2 · 2026-12-01](https://pypi.org/project/openai-agents/0.26.2/#files)

## A regression check for your project

Take a working 0.26.1 call to `stream_response_with_retry` and repeat it on 0.26.2 with the same arguments. Then pass `reported_usage` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.26.2.

[This month in AI](/ai/month/2026-12/)

## Reflections

`agents.run_internal.model_retry.stream_response_with_retry` gained `reported_usage` with a default in 0.26.2. I would first replay the call used in 0.26.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `stream_response_with_retry` use when you omit `reported_usage` in 0.26.2? Which observable result would you compare with 0.26.1?
