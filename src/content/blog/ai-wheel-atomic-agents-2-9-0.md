---
title: "atomic-agents 2.9.0 · BaseChatHistory.load appears in the wheel"
description: "A comparison of atomic-agents 2.8.1 and 2.9.0 locates a change at BaseChatHistory.load. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-07-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-09", "source": "https://pypi.org/project/atomic-agents/2.9.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 atomic-agents 2.8.1 与 2.9.0 的 Python 源文件，本次记录定位到 BaseChatHistory.load。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.8.1 with 2.9.0

The inspected source contains a definition for `atomic_agents.context.base_chat_history.BaseChatHistory.load` in 2.9.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `serialized_data`

Parameters with no declared default include `serialized_data`.

## Inspect both wheels

The comparison uses `atomic_agents-2.8.1-py3-none-any.whl` and `atomic_agents-2.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "atomic_agents-2.8.1-py3-none-any.whl" "atomic_agents.context.base_chat_history.BaseChatHistory.load"
python inspect_ai_wheel.py "atomic_agents-2.9.0-py3-none-any.whl" "atomic_agents.context.base_chat_history.BaseChatHistory.load"
```

[PyPI · 2.8.1 · 2026-06-09](https://pypi.org/project/atomic-agents/2.8.1/#files) · [PyPI · 2.9.0 · 2026-07-09](https://pypi.org/project/atomic-agents/2.9.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `load`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

The 2.9.0 source contains a synchronous definition for `atomic_agents.context.base_chat_history.BaseChatHistory.load`. The scan found none at that path in 2.8.1. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.8.1 and 2.9.0, where should it check whether `load` is available?
