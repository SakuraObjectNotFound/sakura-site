---
title: "atomic-agents 2.8.0 · BaseSystemPromptGenerator.generate_prompt appears in the wheel"
description: "A comparison of atomic-agents 2.7.5 and 2.8.0 locates a change at BaseSystemPromptGenerator.generate_prompt. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-29", "source": "https://pypi.org/project/atomic-agents/2.8.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 atomic-agents 2.7.5 与 2.8.0 的 Python 源文件，本次记录定位到 BaseSystemPromptGenerator.generate_prompt。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.7.5 with 2.8.0

The inspected source contains a definition for `atomic_agents.context.system_prompt_generator.BaseSystemPromptGenerator.generate_prompt` in 2.8.0. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `atomic_agents-2.7.5-py3-none-any.whl` and `atomic_agents-2.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "atomic_agents-2.7.5-py3-none-any.whl" "atomic_agents.context.system_prompt_generator.BaseSystemPromptGenerator.generate_prompt"
python inspect_ai_wheel.py "atomic_agents-2.8.0-py3-none-any.whl" "atomic_agents.context.system_prompt_generator.BaseSystemPromptGenerator.generate_prompt"
```

[PyPI · 2.7.5 · 2026-03-31](https://pypi.org/project/atomic-agents/2.7.5/#files) · [PyPI · 2.8.0 · 2026-05-29](https://pypi.org/project/atomic-agents/2.8.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `generate_prompt`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

The 2.8.0 source contains a synchronous definition for `atomic_agents.context.system_prompt_generator.BaseSystemPromptGenerator.generate_prompt`. The scan found none at that path in 2.7.5. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.7.5 and 2.8.0, where should it check whether `generate_prompt` is available?
