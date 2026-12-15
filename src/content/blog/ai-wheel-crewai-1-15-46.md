---
title: "crewai 1.15.46 · conversation.agent_flow adds the named parameter state"
description: "Compare conversation.agent_flow in crewai 1.15.45 and 1.15.46. The newer signature names state explicitly. Zoom past the package name and into the signature to spot this one."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/crewai/1.15.46/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "从 crewai 1.15.45 升到 1.15.46，state 出现在 conversation.agent_flow 的显式形参里。只看包名看不出这点变化，放大到函数签名试试。"
updatedDate: 2026-12-12
---

## Comparing 1.15.45 with 1.15.46

Compare the signature of `crewai.agent.conversation.agent_flow` in 1.15.45 and 1.15.46. Start with the arguments your application passes by name.

- New named parameters · `state`, `external_editable_state`

## Inspect both wheels

The comparison uses `crewai-1.15.45-py3-none-any.whl` and `crewai-1.15.46-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "crewai-1.15.45-py3-none-any.whl" "crewai.agent.conversation.agent_flow"
python inspect_ai_wheel.py "crewai-1.15.46-py3-none-any.whl" "crewai.agent.conversation.agent_flow"
```

[PyPI · 1.15.45 · 2026-11-24](https://pypi.org/project/crewai/1.15.45/#files) · [PyPI · 1.15.46 · 2026-11-30](https://pypi.org/project/crewai/1.15.46/#files)

## A regression check for your project

Take a working 1.15.45 call to `agent_flow` and repeat it on 1.15.46 with the same arguments. Then pass `state` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.15.46.

[This month in AI](/ai/month/2026-11/)

## Reflections

`crewai.agent.conversation.agent_flow` gained `state` with a default in 1.15.46. I would first replay the call used in 1.15.45, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `crewai.agent.conversation.agent_flow`? What test would tell you whether it still controls `state` after the move from 1.15.45 to 1.15.46?
