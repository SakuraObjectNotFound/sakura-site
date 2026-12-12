---
title: "crewai 1.15.46 · conversation.agent_flow adds the named parameter state"
description: "Comparing the 1.15.45 and 1.15.46 Python distributions reveals a change to conversation.agent_flow. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/crewai/1.15.46/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 crewai 的 1.15.45 和 1.15.46 两份 Python 发行文件，conversation.agent_flow 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.15.45 with 1.15.46

Compare the signature of `crewai.agent.conversation.agent_flow` in 1.15.45 and 1.15.46. Start with the arguments your application passes by name.

- New named parameters · `state`, `external_editable_state`

## Inspect both wheels

The comparison uses `crewai-1.15.45-py3-none-any.whl` and `crewai-1.15.46-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "crewai-1.15.45-py3-none-any.whl" "crewai.agent.conversation.agent_flow"
python inspect_ai_wheel.py "crewai-1.15.46-py3-none-any.whl" "crewai.agent.conversation.agent_flow"
```

[PyPI · 1.15.45 · 2026-11-24](https://pypi.org/project/crewai/1.15.45/#files) · [PyPI · 1.15.46 · 2026-11-30](https://pypi.org/project/crewai/1.15.46/#files)

## A regression check for your project

Take a working 1.15.45 call to `agent_flow` and repeat it on 1.15.46 with the same arguments. Then pass `state` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.15.46.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `state` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `agent_flow` use when you omit `state` in 1.15.46? Which observable result would you compare with 1.15.45?
