---
title: "strands-agents 1.38.0 · Model.count_tokens appears in the wheel"
description: "A comparison of strands-agents 1.37.0 and 1.38.0 locates a change at Model.count_tokens. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-30", "source": "https://pypi.org/project/strands-agents/1.38.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 strands-agents 1.37.0 与 1.38.0 的 Python 源文件，本次记录定位到 Model.count_tokens。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.37.0 with 1.38.0

The inspected source contains a definition for `strands.models.model.Model.count_tokens` in 1.38.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `messages`, `tool_specs`, `system_prompt`, `system_prompt_content`

Parameters with no declared default include `messages`.

## Inspect both wheels

The comparison uses `strands_agents-1.37.0-py3-none-any.whl` and `strands_agents-1.38.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "strands_agents-1.37.0-py3-none-any.whl" "strands.models.model.Model.count_tokens"
python inspect_ai_wheel.py "strands_agents-1.38.0-py3-none-any.whl" "strands.models.model.Model.count_tokens"
```

[PyPI · 1.37.0 · 2026-04-22](https://pypi.org/project/strands-agents/1.37.0/#files) · [PyPI · 1.38.0 · 2026-04-30](https://pypi.org/project/strands-agents/1.38.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `count_tokens`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-04/)

## Reflections

The 1.38.0 source contains an async definition for `strands.models.model.Model.count_tokens`. The scan found none at that path in 1.37.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.37.0 and 1.38.0, where should it check whether `count_tokens` is available?
