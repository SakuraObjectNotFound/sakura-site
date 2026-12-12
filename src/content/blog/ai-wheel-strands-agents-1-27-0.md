---
title: "strands-agents 1.27.0 · Agent.add_hook appears in the wheel"
description: "A comparison of strands-agents 1.26.0 and 1.27.0 locates a change at Agent.add_hook. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/strands-agents/1.27.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 strands-agents 1.26.0 与 1.27.0 的 Python 源文件，本次记录定位到 Agent.add_hook。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.26.0 with 1.27.0

The inspected source contains a definition for `strands.agent.agent.Agent.add_hook` in 1.27.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `callback`, `event_type`

Parameters with no declared default include `callback`.

## Inspect both wheels

The comparison uses `strands_agents-1.26.0-py3-none-any.whl` and `strands_agents-1.27.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "strands_agents-1.26.0-py3-none-any.whl" "strands.agent.agent.Agent.add_hook"
python inspect_ai_wheel.py "strands_agents-1.27.0-py3-none-any.whl" "strands.agent.agent.Agent.add_hook"
```

[PyPI · 1.26.0 · 2026-02-11](https://pypi.org/project/strands-agents/1.26.0/#files) · [PyPI · 1.27.0 · 2026-02-19](https://pypi.org/project/strands-agents/1.27.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `add_hook`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-02/)

## Reflections

The 1.27.0 source contains a synchronous definition for `strands.agent.agent.Agent.add_hook`. The scan found none at that path in 1.26.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.26.0 and 1.27.0, where should it check whether `add_hook` is available?
