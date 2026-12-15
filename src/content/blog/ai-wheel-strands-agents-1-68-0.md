---
title: "strands-agents 1.68.0 · Model.stream adds the named parameter model_state"
description: "Compare Model.stream in strands-agents 1.67.0 and 1.68.0. The newer signature names model_state explicitly. Another named slot. Does your call actually need to fill it?"
pubDate: 2026-11-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-27", "source": "https://pypi.org/project/strands-agents/1.68.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "从 strands-agents 1.67.0 升到 1.68.0，model_state 出现在 Model.stream 的显式形参里。签名变长了一点，调用时要不要多写一项？"
updatedDate: 2026-12-12
---

## Comparing 1.67.0 with 1.68.0

Compare the signature of `strands.models.model.Model.stream` in 1.67.0 and 1.68.0. Start with the arguments your application passes by name.

- New named parameters · `model_state`, `dynamic_trailing_blocks`

## Inspect both wheels

The comparison uses `strands_agents-1.67.0-py3-none-any.whl` and `strands_agents-1.68.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "strands_agents-1.67.0-py3-none-any.whl" "strands.models.model.Model.stream"
python inspect_ai_wheel.py "strands_agents-1.68.0-py3-none-any.whl" "strands.models.model.Model.stream"
```

[PyPI · 1.67.0 · 2026-11-25](https://pypi.org/project/strands-agents/1.67.0/#files) · [PyPI · 1.68.0 · 2026-11-27](https://pypi.org/project/strands-agents/1.68.0/#files)

## A regression check for your project

Take a working 1.67.0 call to `stream` and repeat it on 1.68.0 with the same arguments. Then pass `model_state` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.68.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

`strands.models.model.Model.stream` gained `model_state` with a default in 1.68.0. I would first replay the call used in 1.67.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `strands.models.model.Model.stream`? What test would tell you whether it still controls `model_state` after the move from 1.67.0 to 1.68.0?
